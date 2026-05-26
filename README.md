# 校园生活通

校园生活通是一个面向校园生活场景的综合服务平台，基于 Spring Boot、Redis、Caffeine、RabbitMQ、MySQL 和 Nginx 构建。项目覆盖商铺查询、优惠券秒杀、内容互动、好友关注、签到统计、AI 助手与性能压测等功能，重点演示高并发缓存、异步下单、消息可靠性和容器化部署。

## 功能模块

- **商铺服务**：商铺详情、按类型分页、按名称搜索、商铺分类列表。
- **多级缓存**：Nginx 静态资源缓存 + Caffeine 本地缓存 + Redis 缓存；店铺详情使用逻辑过期、互斥锁和空值缓存降低击穿/穿透风险。
- **用户体系**：手机号验证码登录、Redis token 会话、登录态拦截与自动续期。
- **优惠券秒杀**：Lua 脚本完成库存、时间窗口和一人一单校验，RabbitMQ 异步创建订单。
- **消息可靠性**：RabbitMQ publisher confirm/return、消费端手动 ack、有限重试、死信队列和补偿脚本。
- **社交互动**：关注/取关、共同关注、关注流推送、滚动分页收件箱。
- **探店博客**：发布博客、点赞、点赞排行榜、热度排行。
- **签到统计**：基于 Redis BitMap 记录签到并统计连续签到天数。
- **AI 助手**：独立 Python Agent 服务，支持基于只读 MySQL 数据的校园生活问答/摘要能力。
- **性能压测**：提供 JMeter 秒杀压测脚本、RabbitMQ 消费观察脚本和一致性校验 SQL。

## 技术栈

| 分类 | 技术 | 版本/说明 |
|------|------|-----------|
| 后端框架 | Spring Boot | 2.3.12.RELEASE |
| ORM | MyBatis-Plus | 3.4.3 |
| 数据库 | MySQL | 5.7 |
| 分布式缓存 | Redis | 6.2 |
| 本地缓存 | Caffeine | 2.9.3 |
| 分布式锁 | Redisson | 3.17.1 |
| 消息队列 | RabbitMQ | 3.12-management |
| 工具库 | Hutool | 5.7.17 |
| 前端 | Vue.js + Element UI | 静态页面，由 Nginx 托管 |
| 网关/静态资源 | Nginx | 1.18-alpine |
| AI 服务 | Python Agent | FastAPI 风格独立服务，依赖 `agent/requirements.txt` |
| 压测 | JMeter + Shell | 秒杀链路和 MQ 消费压测 |
| 容器化 | Docker Compose | 一键启动 app、nginx、mysql、redis、rabbitmq、agent |

## 架构概览

```text
Browser
  |
  v
Nginx(静态资源/API 反向代理)
  |
  v
Spring Boot App
  |-- Caffeine 本地缓存
  |-- Redis 缓存/锁/BitMap/Feed
  |-- RabbitMQ 秒杀订单队列
  |-- MySQL 业务数据
  |
  v
Python AI Agent(只读查询 MySQL/Redis)
```

## Docker 部署

```bash
docker compose up -d --build
```

启动后访问：

- 前端页面：<http://localhost:8080>
- 后端 API：<http://localhost:8081>
- RabbitMQ 管理后台：<http://localhost:15672>，默认账号 `hmdp` / `123456`

### 服务列表

| 容器 | 说明 | 端口 |
|------|------|------|
| `hmdp-nginx` | 前端静态资源 + API 反向代理 | 8080 |
| `hmdp-app` | Spring Boot 应用 | 8081 |
| `hmdp-agent` | Python AI Agent | 容器内部 8000 |
| `hmdp-mysql` | MySQL 5.7 | 3306 |
| `hmdp-redis` | Redis 6.2 | 6379 |
| `hmdp-rabbitmq` | RabbitMQ 3.12 管理版 | 5672, 15672 |

MySQL 首次启动会自动执行 `src/main/resources/db/hmdp.sql` 和 `docker/mysql/init/02-ai-readonly-user.sql`。初始化脚本只在数据卷为空时执行，如需重新导入：

```bash
docker compose down -v
docker compose up -d --build
```

### 常用命令

```bash
docker compose ps                    # 查看服务状态
docker compose logs -f app           # 查看应用日志
docker compose logs -f nginx         # 查看 Nginx 日志
docker compose logs -f agent         # 查看 AI Agent 日志
docker compose logs -f rabbitmq      # 查看 MQ 日志
docker compose down                  # 停止服务
docker compose up -d --build         # 修改代码后重建并启动
```

## 本地开发与测试

不依赖 Docker 时，先确保本机已运行 MySQL、Redis、RabbitMQ，并执行过数据库初始化脚本。

```bash
mvn spring-boot:run
```

自定义连接信息：

```bash
MYSQL_HOST=127.0.0.1 REDIS_HOST=127.0.0.1 RABBITMQ_HOST=127.0.0.1 mvn spring-boot:run
```

运行测试：

```bash
mvn test
```

当前测试覆盖 Caffeine 本地缓存命中、Redis/DB 回填本地缓存、店铺更新失效本地缓存等场景。

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `SERVER_PORT` | 8081 | 应用端口 |
| `MYSQL_HOST` | mysql | MySQL 地址 |
| `MYSQL_PORT` | 3306 | MySQL 端口 |
| `MYSQL_DATABASE` | hmdp | 数据库名 |
| `MYSQL_USER` | root | 数据库用户 |
| `MYSQL_PASSWORD` | 123456 | 数据库密码 |
| `REDIS_HOST` | redis | Redis 地址 |
| `REDIS_PORT` | 6379 | Redis 端口 |
| `RABBITMQ_HOST` | rabbitmq | RabbitMQ 地址 |
| `RABBITMQ_PORT` | 5672 | RabbitMQ 端口 |
| `RABBITMQ_USER` | hmdp | RabbitMQ 用户名 |
| `RABBITMQ_PASSWORD` | 123456 | RabbitMQ 密码 |
| `IMAGE_UPLOAD_DIR` | /app/data/imgs | 图片上传目录 |
| `AI_AGENT_URL` | http://agent:8000 | AI Agent 服务地址 |
| `AI_API_KEY` | 空 | AI Agent 调用外部模型时使用 |
| `AI_BASE_URL` | 空 | AI Agent 外部模型 API 地址 |
| `AI_MODEL` | gpt-4o-mini | AI Agent 默认模型名 |

## 项目结构

```text
.
├── agent/                         # Python AI Agent 服务
│   ├── graph/                     # Agent 节点编排
│   ├── prompts/                   # 提示词模板
│   └── tests/                     # Agent 测试
├── docker/                        # Nginx/MySQL 等容器配置
├── perf/                          # JMeter、RabbitMQ 压测与校验脚本
├── src/main/java/com/hmdp/
│   ├── config/                    # MVC、Redisson、RabbitMQ、Caffeine 等配置
│   ├── controller/                # REST 控制器
│   ├── dto/                       # DTO/响应对象
│   ├── entity/                    # 实体类
│   ├── mapper/                    # MyBatis-Plus Mapper
│   ├── mq/                        # RabbitMQ 消费者
│   ├── service/                   # 业务接口与实现
│   └── utils/                     # Redis 常量、锁、拦截器、用户上下文等
├── src/main/resources/
│   ├── db/                        # 数据库初始化 SQL
│   ├── mapper/                    # MyBatis XML
│   └── *.lua                      # Redis 秒杀/补偿 Lua 脚本
├── static/                        # Vue + Element UI 静态页面
├── docker-compose.yml             # 本地完整环境编排
├── Dockerfile                     # Spring Boot 应用镜像
└── pom.xml                        # Maven 依赖与构建配置
```

## 压测与运维辅助

- `perf/jmeter/seckill-voucher-order.jmx`：秒杀下单 JMeter 脚本。
- `perf/jmeter/data/users.csv`：压测用户数据。
- `perf/jmeter/sql/check-seckill-consistency.sql`：秒杀一致性校验。
- `perf/rabbitmq/watch-seckill-queue.sh`：观察秒杀队列消费情况。
- `perf/rabbitmq/run-mq-consume-benchmark.sh`：RabbitMQ 消费压测辅助脚本。
