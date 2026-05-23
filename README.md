# 黑马点评 (hmdp)

基于 Spring Boot + Redis + RabbitMQ 的点评类应用，涵盖商户查询、优惠券秒杀、好友关注、博客发布等功能。

## 技术栈

| 技术 | 版本 |
|------|------|
| Spring Boot | 2.3.12 |
| MyBatis-Plus | 3.4.3 |
| Redis | 6.2 |
| MySQL | 5.7 |
| RabbitMQ | 3.12 |
| Redisson | 3.17.1 |
| Hutool | 5.7 |

前端使用 Vue.js + Element UI。

## 功能模块

- **商户查询** — 按类型/名称搜索、详情页、缓存加速（逻辑过期 + 互斥锁防击穿）
- **用户登录** — 手机号 + 验证码登录，基于 Redis token 的会话管理
- **优惠券秒杀** — Lua 脚本原子校验 + RabbitMQ 异步下单
- **好友关注** — 关注/取关、共同关注、滚动分页收件箱
- **博客** — 发布、点赞、关注流推送、热度排行
- **签到** — Redis BitMap 签到统计

## Docker 部署

```bash
docker compose up -d --build
```

启动后访问：

- 前端页面：<http://localhost:8080>
- 后端 API：<http://localhost:8081>

### 服务架构

| 容器 | 说明 | 端口 |
|------|------|------|
| `hmdp-nginx` | Nginx 前端 + API 反向代理 | 8080 |
| `hmdp-app` | Spring Boot 应用 | 8081 |
| `hmdp-mysql` | MySQL 5.7 | 3306 |
| `hmdp-redis` | Redis 6.2 | 6379 |
| `hmdp-rabbitmq` | RabbitMQ 3.12 (含管理后台) | 5672, 15672 |

MySQL 首次启动会自动执行 `src/main/resources/db/hmdp.sql` 初始化表结构和数据。初始化脚本仅在数据卷为空时执行，如需重新导入，先删除数据卷：

```bash
docker compose down -v
docker compose up -d --build
```

### 常用命令

```bash
docker compose ps                    # 查看服务状态
docker compose logs -f app           # 查看应用日志
docker compose logs -f nginx         # 查看 Nginx 日志
docker compose down                  # 停止服务
docker compose up -d --build         # 修改代码后重建并启动
```

### 环境变量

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

## 本地开发

不依赖 Docker 时，直接用 Maven 启动：

```bash
# 使用默认配置（连接 127.0.0.1）
mvn spring-boot:run

# 自定义连接信息
MYSQL_HOST=127.0.0.1 REDIS_HOST=127.0.0.1 mvn spring-boot:run
```

需要先确保本机已运行 MySQL 和 Redis，并执行过 `src/main/resources/db/hmdp.sql` 初始化脚本。

## 项目结构

```
src/main/java/com/hmdp/
├── config/          # Spring 配置（MVC 拦截器、Redisson、RabbitMQ 等）
├── controller/      # 控制器层
├── dto/             # 数据传输对象
├── entity/          # 实体类
├── mapper/          # MyBatis-Plus Mapper
├── mq/              # RabbitMQ 消费者
├── service/         # 服务接口与实现
└── utils/           # 工具类（Redis 锁、常量、拦截器等）
```
