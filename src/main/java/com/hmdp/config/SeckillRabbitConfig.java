package com.hmdp.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SeckillRabbitConfig {

    public static final String SECKILL_EXCHANGE = "hmdp.seckill.exchange";
    public static final String SECKILL_ORDER_QUEUE = "hmdp.seckill.order.queue";
    public static final String SECKILL_ORDER_ROUTING_KEY = "hmdp.seckill.order";
    public static final String SECKILL_RETRY_EXCHANGE = "hmdp.seckill.retry.exchange";
    public static final String SECKILL_ORDER_RETRY_QUEUE = "hmdp.seckill.order.retry.queue";
    public static final String SECKILL_ORDER_RETRY_ROUTING_KEY = "hmdp.seckill.order.retry";
    public static final String SECKILL_DLX_EXCHANGE = "hmdp.seckill.dlx.exchange";
    public static final String SECKILL_ORDER_DLQ = "hmdp.seckill.order.dlq";
    public static final String SECKILL_ORDER_DLQ_ROUTING_KEY = "hmdp.seckill.order.dlq";
    public static final String RETRY_COUNT_HEADER = "x-retry-count";
    public static final int MAX_RETRY_COUNT = 3;
    public static final int RETRY_DELAY_MILLISECONDS = 1000;

    @Bean
    public DirectExchange seckillExchange() {
        return new DirectExchange(SECKILL_EXCHANGE, true, false);
    }

    @Bean
    public DirectExchange seckillRetryExchange() {
        return new DirectExchange(SECKILL_RETRY_EXCHANGE, true, false);
    }

    @Bean
    public DirectExchange seckillDlxExchange() {
        return new DirectExchange(SECKILL_DLX_EXCHANGE, true, false);
    }

    @Bean
    public Queue seckillOrderQueue() {
        return new Queue(SECKILL_ORDER_QUEUE, true);
    }

    @Bean
    public Queue seckillOrderRetryQueue() {
        return QueueBuilder.durable(SECKILL_ORDER_RETRY_QUEUE)
                .ttl(RETRY_DELAY_MILLISECONDS)
                .deadLetterExchange(SECKILL_EXCHANGE)
                .deadLetterRoutingKey(SECKILL_ORDER_ROUTING_KEY)
                .build();
    }

    @Bean
    public Queue seckillOrderDlq() {
        return new Queue(SECKILL_ORDER_DLQ, true);
    }

    @Bean
    public Binding seckillOrderBinding() {
        return BindingBuilder.bind(seckillOrderQueue()).to(seckillExchange()).with(SECKILL_ORDER_ROUTING_KEY);
    }

    @Bean
    public Binding seckillOrderRetryBinding() {
        return BindingBuilder.bind(seckillOrderRetryQueue()).to(seckillRetryExchange()).with(SECKILL_ORDER_RETRY_ROUTING_KEY);
    }

    @Bean
    public Binding seckillOrderDlqBinding() {
        return BindingBuilder.bind(seckillOrderDlq()).to(seckillDlxExchange()).with(SECKILL_ORDER_DLQ_ROUTING_KEY);
    }
}
