package com.hmdp.service.impl;


import com.hmdp.config.SeckillRabbitConfig;
import com.hmdp.dto.Result;
import com.hmdp.entity.VoucherOrder;
import com.hmdp.mapper.VoucherOrderMapper;
import com.hmdp.service.IVoucherOrderService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hmdp.utils.RedisWorker;
import com.hmdp.utils.UserHolder;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.connection.CorrelationData;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.Resource;
import java.util.Collections;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * <p>
 *  服务实现类
 * </p>
 *
 * @author 虎哥
 * @since 2021-12-22
 */
@Slf4j
@Service
public class VoucherOrderServiceImpl extends ServiceImpl<VoucherOrderMapper, VoucherOrder> implements IVoucherOrderService {
    @Autowired
    private SeckillVoucherServiceImpl seckillVoucherService;
    @Resource
    private RedisWorker redisWorker;
    @Autowired
    private StringRedisTemplate stringRedisTemplate;
    @Autowired
    private RabbitTemplate rabbitTemplate;

    private static final DefaultRedisScript<Long> SECKILL_SCRIPT;
    private static final DefaultRedisScript<Long> COMPENSATE_SCRIPT;
    private final Map<String, PendingSeckillOrder> pendingOrders = new ConcurrentHashMap<>();

    static {
        SECKILL_SCRIPT = new DefaultRedisScript<>();
        SECKILL_SCRIPT.setLocation(new ClassPathResource("seckill.lua"));
        SECKILL_SCRIPT.setResultType(Long.class);

        COMPENSATE_SCRIPT = new DefaultRedisScript<>();
        COMPENSATE_SCRIPT.setLocation(new ClassPathResource("compensate_seckill.lua"));
        COMPENSATE_SCRIPT.setResultType(Long.class);
    }

    @PostConstruct
    public void initRabbitCallbacks() {
        rabbitTemplate.setConfirmCallback((correlationData, ack, cause) -> {
            if (correlationData == null || correlationData.getId() == null) {
                return;
            }
            String orderId = correlationData.getId();
            PendingSeckillOrder pendingOrder = pendingOrders.get(orderId);
            if (pendingOrder == null) {
                return;
            }
            if (ack) {
                pendingOrders.remove(orderId);
                return;
            }
            log.error("秒杀订单消息发送到交换机失败，orderId={}, cause={}", orderId, cause);
            compensateAndRemove(orderId, pendingOrder);
        });

        rabbitTemplate.setReturnCallback((message, replyCode, replyText, exchange, routingKey) -> {
            if (!SeckillRabbitConfig.SECKILL_EXCHANGE.equals(exchange)
                    || !SeckillRabbitConfig.SECKILL_ORDER_ROUTING_KEY.equals(routingKey)) {
                return;
            }
            String orderId = message.getMessageProperties().getCorrelationId();
            if (orderId == null) {
                log.error("秒杀订单消息路由失败，但缺少 correlationId，replyCode={}, replyText={}", replyCode, replyText);
                return;
            }
            PendingSeckillOrder pendingOrder = pendingOrders.get(orderId);
            if (pendingOrder == null) {
                return;
            }
            log.error("秒杀订单消息路由失败，orderId={}, replyCode={}, replyText={}", orderId, replyCode, replyText);
            compensateAndRemove(orderId, pendingOrder);
        });
    }

    /*public Result seckillVoucher(Long voucherId) {
        //1.查询优惠券
        SeckillVoucher seckillVoucher = seckillVoucherService.getById(voucherId);
        //2.判断秒杀是否开始
        if (seckillVoucher.getBeginTime().isAfter(LocalDateTime.now())){
            return Result.fail("秒杀还未开始");
        }
        //3.判断秒杀是否结束
        if (seckillVoucher.getEndTime().isBefore(LocalDateTime.now())){
            return Result.fail("秒杀已经结束");
        }
        //4.判断库存是否充足
        if (seckillVoucher.getStock()<1){
            return Result.fail("库存不足");
        }
        //一人一单逻辑
        Long userId = UserHolder.getUser().getId();
        *//*synchronized (userId.toString().intern()) {
            IVoucherOrderService proxy = (IVoucherOrderService) AopContext.currentProxy();
            return proxy.createVoucherOrder(voucherId);
        }*//*
        //SimpleRedisLock simpleRedisLock = new SimpleRedisLock(stringRedisTemplate, "order:" + userId);
        RLock lock = redissonClient.getLock("lock:order:" + userId);
        boolean isLock = lock.tryLock();
        if (!isLock){
            return Result.fail("用户已购买一次");
        }
        try {
            IVoucherOrderService proxy = (IVoucherOrderService) AopContext.currentProxy();
            return proxy.createVoucherOrder(voucherId);
        } finally {
            lock.unlock();
        }
    }*/
    public Result seckillVoucher(Long voucherId) {
        Long userId = UserHolder.getUser().getId();
        long orderId = redisWorker.nextId("order");
        Long result = stringRedisTemplate.execute(
                SECKILL_SCRIPT,
                Collections.emptyList(),
                voucherId.toString(), userId.toString(), String.valueOf(orderId), String.valueOf(System.currentTimeMillis())
        );
        if (result == null) {
            return Result.fail("系统繁忙，请稍后再试");
        }
        int r = result.intValue();
        if (r != 0){
            return Result.fail(getSeckillFailMessage(r));
        }
        VoucherOrder voucherOrder = new VoucherOrder();
        voucherOrder.setId(orderId);
        voucherOrder.setUserId(userId);
        voucherOrder.setVoucherId(voucherId);
        String orderIdText = String.valueOf(orderId);
        PendingSeckillOrder pendingOrder = new PendingSeckillOrder(voucherOrder);
        pendingOrders.put(orderIdText, pendingOrder);
        try {
            rabbitTemplate.convertAndSend(
                    SeckillRabbitConfig.SECKILL_EXCHANGE,
                    SeckillRabbitConfig.SECKILL_ORDER_ROUTING_KEY,
                    voucherOrder,
                    message -> {
                        message.getMessageProperties().setCorrelationId(orderIdText);
                        return message;
                    },
                    new CorrelationData(orderIdText)
            );
        } catch (AmqpException e) {
            pendingOrders.remove(orderIdText);
            compensateOrder(pendingOrder);
            log.error("秒杀订单消息发送异常，orderId={}", orderIdText, e);
            return Result.fail("系统繁忙，请稍后再试");
        }
        return Result.ok(orderId);
    }

    private String getSeckillFailMessage(int result) {
        switch (result) {
            case 1:
                return "库存不足";
            case 2:
                return "不能重复下单";
            case 3:
                return "秒杀还未开始";
            case 4:
                return "秒杀已经结束";
            default:
                return "系统繁忙，请稍后再试";
        }
    }

    private void compensateAndRemove(String orderId, PendingSeckillOrder pendingOrder) {
        try {
            compensateOrder(pendingOrder);
        } finally {
            pendingOrders.remove(orderId);
        }
    }

    private void compensateOrder(PendingSeckillOrder pendingOrder) {
        if (!pendingOrder.compensated.compareAndSet(false, true)) {
            return;
        }
        VoucherOrder order = pendingOrder.voucherOrder;
        Long result = stringRedisTemplate.execute(
                COMPENSATE_SCRIPT,
                Collections.emptyList(),
                String.valueOf(order.getVoucherId()), String.valueOf(order.getUserId())
        );
        log.warn("已补偿秒杀预扣库存，orderId={}, voucherId={}, userId={}, result={}",
                order.getId(), order.getVoucherId(), order.getUserId(), result);
    }

    @Transactional
    public boolean createVoucherOrder(VoucherOrder voucherOrder) {
        //5.扣减库存
        boolean success = seckillVoucherService.update()
                .setSql("stock = stock - 1") // 使用SQL表达式确保原子性
                .eq("voucher_id", voucherOrder.getVoucherId())
                .gt("stock", 0) // 确保库存大于0才能扣减
                .update();
        if (!success) {
            return false;
        }
        save(voucherOrder);
        return true;
    }

    private static class PendingSeckillOrder {
        private final VoucherOrder voucherOrder;
        private final AtomicBoolean compensated = new AtomicBoolean(false);

        private PendingSeckillOrder(VoucherOrder voucherOrder) {
            this.voucherOrder = voucherOrder;
        }
    }
}
