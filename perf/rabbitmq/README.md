# RabbitMQ 秒杀队列观测

这里的脚本用于压测时观察秒杀 MQ 主队列、重试队列和死信队列。

## 观测队列

```bash
bash perf/rabbitmq/watch-seckill-queue.sh
```

默认输出：

```text
perf-results/rabbitmq/watch-{timestamp}/queue-metrics.csv
```

采集字段包含主队列、retry 队列、DLQ 的 `ready`、`unacked`、`total`、`publish/s`、`deliver/s`、`ack/s`。

注意：RabbitMQ Management API 返回的 `ack/s` 是 broker 侧移动平均，通常有 1-3 秒滞后。判断消费能力时要和应用日志里的 `success/s`、`pending` 一起看。

## 一键测试 MQ 消费能力

```bash
SCENARIO=step-300 \
DURATION=120 \
DRAIN_TIMEOUT=60 \
bash perf/rabbitmq/run-mq-consume-benchmark.sh
```

脚本会先启动队列观测，再调用现有 JMeter 秒杀脚本制造 MQ 消息，最后等待主队列清空并生成摘要：

```text
perf-results/rabbitmq/benchmark-{timestamp}/summary.txt
```

如果 `MQ ack/s < HTTP QPS * 0.8`，说明消费者并发可能不足，下一步优先考虑调整：

```yaml
spring:
  rabbitmq:
    listener:
      simple:
        concurrency: 4
        max-concurrency: 8
```

本轮脚本只观测，不自动修改消费者并发。

