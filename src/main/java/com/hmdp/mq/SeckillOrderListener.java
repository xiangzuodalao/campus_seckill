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

import javax.annotation.Resource;
import java.io.IOException;
import java.util.Map;

@Slf4j
@Component
public class SeckillOrderListener {

    @Resource
    private IVoucherOrderService voucherOrderService;
    @Resource
    private RabbitTemplate rabbitTemplate;

    @RabbitListener(queues = SeckillRabbitConfig.SECKILL_ORDER_QUEUE)
    public void handleVoucherOrder(VoucherOrder voucherOrder, Channel channel, Message message) throws IOException {
        long deliveryTag = message.getMessageProperties().getDeliveryTag();
        try {
            voucherOrderService.createVoucherOrder(voucherOrder);
            channel.basicAck(deliveryTag, false);
        } catch (DuplicateKeyException e) {
            log.warn("秒杀订单重复消息，直接确认，orderId={}", voucherOrder.getId());
            channel.basicAck(deliveryTag, false);
        } catch (Exception e) {
            handleConsumeFailure(voucherOrder, channel, message, deliveryTag, e);
        }
    }

    private void handleConsumeFailure(VoucherOrder voucherOrder, Channel channel, Message message, long deliveryTag, Exception e) throws IOException {
        int retryCount = getRetryCount(message);
        try {
            if (retryCount >= SeckillRabbitConfig.MAX_RETRY_COUNT) {
                sendToDlq(voucherOrder, message, retryCount, e);
                channel.basicAck(deliveryTag, false);
                return;
            }
            sendToRetryQueue(voucherOrder, message, retryCount + 1);
            channel.basicAck(deliveryTag, false);
        } catch (AmqpException ex) {
            log.error("秒杀订单重试/死信转发失败，原消息重新入队，orderId={}", voucherOrder.getId(), ex);
            channel.basicNack(deliveryTag, false, true);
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
        log.error("秒杀订单消费超过最大重试次数，发送到死信队列，orderId={}, retryCount={}", voucherOrder.getId(), retryCount, e);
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
}
