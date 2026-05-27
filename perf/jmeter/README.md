# `/voucher-order/seckill/{id}` JMeter 秒杀压测

这个目录把秒杀压测计划落成可执行资产：

- `seckill-voucher-order.jmx`：可直接导入 JMeter 的压测脚本。
- `data/users.csv`：用户 token 模板。
- `run-seckill-test.sh`：命令行执行入口。
- `prepare-resume-seckill-data.sh`：生成大量压测 token，并用 `redis-cli --pipe` 导入 Redis。
- `sql/check-seckill-consistency.sql`：压测后一致性校验。
- `sql/reset-seckill-fixture.sql`：专用压测券的数据重置模板。

## 1. 前置准备

确认服务按 `DOCKER.md` 启动后可访问：

```bash
curl http://localhost:8081
```

准备一个专用压测秒杀券，默认 `voucherId=5`。每轮压测前确认：

- 秒杀券在有效期内。
- 初始库存符合本轮场景。
- 订单表中没有该券的历史压测订单。
- Redis 秒杀库存与数据库库存一致。
- `data/users.csv` 中 token 数量大于本轮并发用户数。

`users.csv` 格式：

```csv
userId,token
1,real-token-1
2,real-token-2
```

默认请求头为：

```http
authorization: ${token}
```

如果项目实际使用其他 header，执行时通过 `AUTH_HEADER` 覆盖。

## 2. 运行方式

安装 JMeter 后，在项目根目录执行：

```bash
bash perf/jmeter/run-seckill-test.sh smoke
```

可用场景：

```text
smoke        10 并发，1 分钟
baseline     100 并发，5 分钟
step-100     100 并发，2 分钟
step-300     300 并发，2 分钟
step-500     500 并发，2 分钟
step-1000    1000 并发，2 分钟
step-2000    2000 并发，2 分钟
step-5000    5000 并发，2 分钟
spike-5000   5000 并发，3 秒启动，1 分钟
spike-500    500 并发，1 秒启动，30 秒
spike-10000  10000 并发，3 秒启动，1 分钟
```

常用覆盖参数：

```bash
VOUCHER_ID=5 \
HOST=localhost \
PORT=8081 \
USERS_CSV=/absolute/path/users.csv \
bash perf/jmeter/run-seckill-test.sh baseline
```

如果本机 JMeter 命令不是 `jmeter`：

```bash
JMETER_BIN=/path/to/jmeter bash perf/jmeter/run-seckill-test.sh smoke
```

结果会生成到：

```text
perf-results/jmeter/{scenario}-{timestamp}/
```

其中：

- `results.jtl`：原始采样结果。
- `summary.jtl`：监听器输出。
- `html/index.html`：JMeter HTML 报告。

## 3. 推荐执行顺序

每一轮压测前重置压测券数据，再执行压测，最后做一致性校验。

```bash
# 1. 重置 MySQL 数据，必要时同步重置 Redis key
mysql -h127.0.0.1 -P3306 -uroot -p123456 hmdp < perf/jmeter/sql/reset-seckill-fixture.sql

# 2. 冒烟
bash perf/jmeter/run-seckill-test.sh smoke

# 3. 校验
mysql -h127.0.0.1 -P3306 -uroot -p123456 hmdp < perf/jmeter/sql/check-seckill-consistency.sql
```

阶梯压测建议顺序：

```bash
bash perf/jmeter/run-seckill-test.sh baseline
bash perf/jmeter/run-seckill-test.sh step-100
bash perf/jmeter/run-seckill-test.sh step-300
bash perf/jmeter/run-seckill-test.sh step-500
bash perf/jmeter/run-seckill-test.sh step-1000
bash perf/jmeter/run-seckill-test.sh step-2000
bash perf/jmeter/run-seckill-test.sh step-5000
```

洪峰场景：

```bash
bash perf/jmeter/run-seckill-test.sh spike-500
bash perf/jmeter/run-seckill-test.sh spike-5000
bash perf/jmeter/run-seckill-test.sh spike-10000
```

## 4. 简历数据压测准备

为了避免 `users.csv` 读完后线程提前停止，简历数据压测使用 10 万 token 和 10 万库存：

```bash
VOUCHER_ID=5 \
STOCK=100000 \
USER_COUNT=100000 \
bash perf/jmeter/prepare-resume-seckill-data.sh
```

脚本会：

- 生成 `data/users.csv`。
- 生成 RESP 文件并通过 `redis-cli --pipe` 批量导入登录 token。
- 重置 `tb_voucher_order`、`tb_seckill_voucher.stock`、`seckill:stock:{voucherId}`、`seckill:begin:{voucherId}`、`seckill:end:{voucherId}` 和 `seckill:order:{voucherId}`。
- 尝试清空 RabbitMQ 主队列、重试队列和死信队列。

JMeter 默认会断言响应体包含 `"success":true`，避免把 HTTP 200 的业务失败误算成成功。库存耗尽这类正确性场景可关闭该断言：

```bash
EXPECT_BUSINESS_SUCCESS=false bash perf/jmeter/run-seckill-test.sh spike-500
```

如果当前用户不能直接执行 Docker，可传入：

```bash
DOCKER_CMD="sudo docker" bash perf/jmeter/prepare-resume-seckill-data.sh
```

如果当前 sudo 需要密码且无法交互输入，可临时传入：

```bash
DOCKER_CMD="sudo docker" \
DOCKER_SUDO_PASSWORD="your-password" \
bash perf/jmeter/prepare-resume-seckill-data.sh
```

## 5. 通过标准

压测后必须同时满足：

- 成功订单数小于或等于初始库存。
- 同一用户重复下单查询结果为空。
- 初始库存减成功订单数等于剩余库存。
- HTTP 5xx 错误率低于 `0.1%`。
- 业务失败只来自库存不足、重复下单、活动未开始或已结束等预期失败。
- 最高稳定并发需要连续稳定运行 `5-10` 分钟。

如果 TPS 不再增长、P95/P99 急剧升高、错误率超过阈值，或 Redis/MySQL/应用 CPU 长时间处于高位，即认为已到达或超过系统拐点。

## 6. 监控建议

压测时同步观察：

- JMeter：TPS、平均响应时间、P95、P99、错误率。
- 应用：CPU、内存、GC、线程池、接口耗时。
- Redis：QPS、CPU、内存、慢查询、连接数。
- MySQL：连接数、慢 SQL、锁等待、CPU、订单写入量。
- 异步队列：积压长度、消费速度、失败重试数。

高并发场景下，单台 JMeter 发压机可能先到瓶颈。若本机 CPU、网络或 JMeter 错误率异常，应改用分布式 JMeter 多机发压。
