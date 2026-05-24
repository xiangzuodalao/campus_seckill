package com.hmdp.mq;

import com.hmdp.config.SeckillRabbitConfig;
import com.hmdp.entity.VoucherOrder;
import com.hmdp.service.IVoucherOrderService;
import com.rabbitmq.client.Channel;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import javax.annotation.Resource;
import java.io.IOException;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.LongAdder;

@Slf4j
@Component
public class SeckillOrderListener {

    private static final int METRICS_INTERVAL_SECONDS = 5;
    private static final int PREFETCH_WARNING_THRESHOLD = 40;

    @Resource
    private IVoucherOrderService voucherOrderService;
    @Resource
    private RabbitTemplate rabbitTemplate;

    private final ConsumeMetrics metrics = new ConsumeMetrics();
    private final ScheduledExecutorService metricsLogger = Executors.newSingleThreadScheduledExecutor(r -> {
        Thread thread = new Thread(r, "seckill-order-consume-metrics");
        thread.setDaemon(true);
        return thread;
    });

    @PostConstruct
    public void startMetricsLogger() {
        metricsLogger.scheduleAtFixedRate(
                this::logMetricsSafely,
                METRICS_INTERVAL_SECONDS,
                METRICS_INTERVAL_SECONDS,
                TimeUnit.SECONDS
        );
    }

    @PreDestroy
    public void stopMetricsLogger() {
        metricsLogger.shutdownNow();
    }

    @RabbitListener(queues = SeckillRabbitConfig.SECKILL_ORDER_QUEUE)
    public void handleVoucherOrder(VoucherOrder voucherOrder, Channel channel, Message message) throws IOException {
        long deliveryTag = message.getMessageProperties().getDeliveryTag();
        long startNanos = System.nanoTime();
        metrics.markReceived();
        try {
            boolean created = voucherOrderService.createVoucherOrder(voucherOrder);
            channel.basicAck(deliveryTag, false);
            if (created) {
                metrics.markSuccess(startNanos);
            } else {
                log.warn("秒杀订单消费业务失败，DB库存不足，orderId={}, voucherId={}",
                        voucherOrder.getId(), voucherOrder.getVoucherId());
                metrics.markBusinessFail(startNanos);
            }
        } catch (DuplicateKeyException e) {
            log.warn("秒杀订单重复消息，直接确认，orderId={}", voucherOrder.getId());
            channel.basicAck(deliveryTag, false);
            metrics.markDuplicate(startNanos);
        } catch (Exception e) {
            ConsumeOutcome outcome = handleConsumeFailure(voucherOrder, channel, message, deliveryTag, e);
            if (outcome == ConsumeOutcome.RETRY) {
                metrics.markRetry(startNanos);
            } else if (outcome == ConsumeOutcome.DLQ) {
                metrics.markDlq(startNanos);
            }
        }
    }

    private ConsumeOutcome handleConsumeFailure(VoucherOrder voucherOrder, Channel channel, Message message,
                                                long deliveryTag, Exception e) throws IOException {
        int retryCount = getRetryCount(message);
        try {
            if (retryCount >= SeckillRabbitConfig.MAX_RETRY_COUNT) {
                sendToDlq(voucherOrder, message, retryCount, e);
                channel.basicAck(deliveryTag, false);
                return ConsumeOutcome.DLQ;
            }
            sendToRetryQueue(voucherOrder, message, retryCount + 1);
            channel.basicAck(deliveryTag, false);
            return ConsumeOutcome.RETRY;
        } catch (AmqpException ex) {
            log.error("秒杀订单重试/死信转发失败，原消息重新入队，orderId={}", voucherOrder.getId(), ex);
            channel.basicNack(deliveryTag, false, true);
            return ConsumeOutcome.REQUEUE;
        }
    }

    private int getRetryCount(Message message) {
        Map<String, Object> headers = message.getMessageProperties().getHeaders();
        Object retryCount = headers.get(SeckillRabbitConfig.RETRY_COUNT_HEADER);
        if (retryCount instanceof Number) {
            return ((Number) retryCount).intValue();
        }
        if (retryCount instanceof String) {
            try {
                return Integer.parseInt((String) retryCount);
            } catch (NumberFormatException e) {
                log.warn("秒杀订单重试次数 header 格式异常，按首次重试处理，value={}", retryCount);
            }
        }
        return 0;
    }

    private void sendToRetryQueue(VoucherOrder voucherOrder, Message sourceMessage, int retryCount) {
        log.warn("秒杀订单消费失败，发送到重试队列，orderId={}, retryCount={}", voucherOrder.getId(), retryCount);
        rabbitTemplate.convertAndSend(
                SeckillRabbitConfig.SECKILL_RETRY_EXCHANGE,
                SeckillRabbitConfig.SECKILL_ORDER_RETRY_ROUTING_KEY,
                voucherOrder,
                message -> {
                    message.getMessageProperties().setCorrelationId(getCorrelationId(voucherOrder, sourceMessage));
                    message.getMessageProperties().setHeader(SeckillRabbitConfig.RETRY_COUNT_HEADER, retryCount);
                    return message;
                }
        );
    }

    private void sendToDlq(VoucherOrder voucherOrder, Message sourceMessage, int retryCount, Exception e) {
        log.error("秒杀订单消费超过最大重试次数，发送到死信队列，orderId={}, retryCount={}",
                voucherOrder.getId(), retryCount, e);
        rabbitTemplate.convertAndSend(
                SeckillRabbitConfig.SECKILL_DLX_EXCHANGE,
                SeckillRabbitConfig.SECKILL_ORDER_DLQ_ROUTING_KEY,
                voucherOrder,
                message -> {
                    message.getMessageProperties().setCorrelationId(getCorrelationId(voucherOrder, sourceMessage));
                    message.getMessageProperties().setHeader(SeckillRabbitConfig.RETRY_COUNT_HEADER, retryCount);
                    message.getMessageProperties().setHeader("x-error-message", e.getMessage());
                    return message;
                }
        );
    }

    private String getCorrelationId(VoucherOrder voucherOrder, Message sourceMessage) {
        String correlationId = sourceMessage.getMessageProperties().getCorrelationId();
        return correlationId == null ? String.valueOf(voucherOrder.getId()) : correlationId;
    }

    private void logMetricsSafely() {
        try {
            metrics.logAndResetWindow();
        } catch (Exception e) {
            log.warn("秒杀订单消费指标日志输出失败", e);
        }
    }

    private enum ConsumeOutcome {
        RETRY,
        DLQ,
        REQUEUE
    }

    private static class ConsumeMetrics {
        private final LongAdder receivedTotal = new LongAdder();
        private final LongAdder successTotal = new LongAdder();
        private final LongAdder duplicateTotal = new LongAdder();
        private final LongAdder businessFailTotal = new LongAdder();
        private final LongAdder retryTotal = new LongAdder();
        private final LongAdder dlqTotal = new LongAdder();

        private final LongAdder receivedWindow = new LongAdder();
        private final LongAdder successWindow = new LongAdder();
        private final LongAdder duplicateWindow = new LongAdder();
        private final LongAdder businessFailWindow = new LongAdder();
        private final LongAdder retryWindow = new LongAdder();
        private final LongAdder dlqWindow = new LongAdder();
        private final LongAdder costWindowNanos = new LongAdder();
        private final LongAdder finishedWindow = new LongAdder();
        private final AtomicLong maxCostWindowNanos = new AtomicLong();

        private void markReceived() {
            receivedTotal.increment();
            receivedWindow.increment();
        }

        private void markSuccess(long startNanos) {
            successTotal.increment();
            successWindow.increment();
            recordCost(startNanos);
        }

        private void markDuplicate(long startNanos) {
            duplicateTotal.increment();
            duplicateWindow.increment();
            recordCost(startNanos);
        }

        private void markBusinessFail(long startNanos) {
            businessFailTotal.increment();
            businessFailWindow.increment();
            recordCost(startNanos);
        }

        private void markRetry(long startNanos) {
            retryTotal.increment();
            retryWindow.increment();
            recordCost(startNanos);
        }

        private void markDlq(long startNanos) {
            dlqTotal.increment();
            dlqWindow.increment();
            recordCost(startNanos);
        }

        private void recordCost(long startNanos) {
            long costNanos = System.nanoTime() - startNanos;
            costWindowNanos.add(costNanos);
            finishedWindow.increment();
            updateMaxCost(costNanos);
        }

        private void updateMaxCost(long costNanos) {
            long current;
            do {
                current = maxCostWindowNanos.get();
                if (costNanos <= current) {
                    return;
                }
            } while (!maxCostWindowNanos.compareAndSet(current, costNanos));
        }

        private void logAndResetWindow() {
            long received = receivedWindow.sumThenReset();
            long success = successWindow.sumThenReset();
            long duplicate = duplicateWindow.sumThenReset();
            long businessFail = businessFailWindow.sumThenReset();
            long retry = retryWindow.sumThenReset();
            long dlq = dlqWindow.sumThenReset();
            long finished = finishedWindow.sumThenReset();
            long costNanos = costWindowNanos.sumThenReset();
            long maxCostNanos = maxCostWindowNanos.getAndSet(0);
            long pending = pending();
            double interval = METRICS_INTERVAL_SECONDS;
            double avgCostMs = finished == 0 ? 0 : nanosToMillis(costNanos) / finished;
            double maxCostMs = nanosToMillis(maxCostNanos);

            log.info("秒杀MQ消费指标: received/s={}, success/s={}, duplicate/s={}, businessFail/s={}, retry/s={}, dlq/s={}, pending={}, avgCostMs={}, maxCostMs={}",
                    rate(received, interval),
                    rate(success, interval),
                    rate(duplicate, interval),
                    rate(businessFail, interval),
                    rate(retry, interval),
                    rate(dlq, interval),
                    pending,
                    format(avgCostMs),
                    format(maxCostMs));

            if (pending >= PREFETCH_WARNING_THRESHOLD) {
                log.warn("秒杀MQ消费pending接近prefetch，pending={}, prefetch=50，消费者可能阻塞或并发不足", pending);
            }
        }

        private long pending() {
            return receivedTotal.sum()
                    - successTotal.sum()
                    - duplicateTotal.sum()
                    - businessFailTotal.sum()
                    - retryTotal.sum()
                    - dlqTotal.sum();
        }

        private double rate(long count, double intervalSeconds) {
            return Double.parseDouble(format(count / intervalSeconds));
        }

        private double nanosToMillis(long nanos) {
            return nanos / 1_000_000.0;
        }

        private String format(double value) {
            return String.format("%.2f", value);
        }
    }
}
