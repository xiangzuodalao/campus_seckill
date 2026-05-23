# AGENTS.md

## 项目概述

黑马点评 (hmdp)，基于 Spring Boot 2.3.12 + MyBatis-Plus + Redis 的点评类 Web 应用。前后端分离，前端 Vue.js + Element UI，通过 Nginx 静态托管，后端纯 API。

## 常用命令

```bash
# 本地开发（需要本机 MySQL + Redis，并执行过 db/hmdp.sql）
mvn spring-boot:run

# Docker Compose 一键全栈启动
docker compose up -d --build

# 查看应用日志
docker compose logs -f app

# 重建并重启 app 容器
docker compose up -d --build app

# 编译检查（不跑测试）
mvn compile -q

# 打包
mvn package -DskipTests
```

## 技术栈与版本

| 技术 | 版本 | 用途 |
|------|------|------|
| Spring Boot | 2.3.12.RELEASE | 应用框架 |
| MyBatis-Plus | 3.4.3 | ORM |
| Redis / Lettuce | 6.2 | 缓存、分布式锁、Stream |
| Redisson | 3.17.1 | 分布式锁 |
| MySQL | 5.7 | 持久化存储 |
| Nginx | 1.18 | 静态资源 + 反向代理 |
| Hutool | 5.7 | 工具类 |

## 项目结构

```
src/main/java/com/hmdp/
├── config/          # MvcConfig（拦截器配置）、RedissonConfig
├── controller/      # 对外 REST API
├── dto/             # LoginFormDTO、Result、UserDTO 等
├── entity/          # 数据库实体（对应 tb_* 表）
├── mapper/          # MyBatis-Plus BaseMapper
├── service/
│   └── impl/        # 核心业务逻辑
└── utils/           # RedisConstants、SystemConstants、RegexUtils 等

src/main/resources/
├── application.yaml # 主配置（支持环境变量覆盖）
├── db/hmdp.sql      # 数据库初始化脚本
└── seckill.lua      # 秒杀 Lua 脚本

static/              # 前端静态页面（Nginx 直接托管）
docker/nginx/        # Nginx 配置模板
```

## Docker 架构

```
浏览器 :8080 → hmdp-nginx (静态文件 + /api/* 反向代理)
                    │
                    ▼
              hmdp-app :8081 (Spring Boot)
                    │
            ┌───────┴───────┐
            ▼               ▼
       hmdp-mysql       hmdp-redis
        :3306            :6379
```

- Nginx: 静态文件来自 `./static/` 目录，API 请求透传到 `app:8081`
- MySQL: 首次启动自动导入 `db/hmdp.sql`
- 所有容器默认 `restart: unless-stopped`

## 核心功能与架构

### 1. 用户登录
- 手机号 + 验证码登录（/user/code → /user/login）
- 验证码存储在 Redis: `login:code:{phone}`，TTL 2 分钟
- 登录成功返回 token，用户信息存 Redis Hash: `login:token:{token}`，TTL 25 天
- 拦截器：`RefreshTokenInterceptor`（刷新 token TTL）+ `LoginInterceptor`（校验登录态）

### 2. 商铺缓存
- 三层策略可选：`queryWithPassThrough`（缓存穿透保护）、`queryWithMutex`（互斥锁）、`queryWithLogicalExpire`（逻辑过期，当前启用）
- 缓存 key: `cache:shop:{id}`，逻辑过期时间 30s
- 更新商铺时删除缓存，下次查询时重建
- 启动时有 `@PostConstruct` 预热所有店铺到 Redis

### 3. 秒杀
- 新增秒杀券时库存写入 Redis: `seckill:stock:{voucherId}`
- 下单流程：Lua 脚本（校验库存 + 一人一单 + 扣库存 + 写 Redis Stream） → Java BlockingQueue → 异步写 DB（扣库存 + 创建订单）
- 订单 ID 使用 `RedisWorker` 全局唯一 ID 生成器
- 分布式锁用 Redisson（一人一单场景）

### 4. 好友关注
- 关注/取关、共同关注、滚动分页收件箱（推送到粉丝 Feed）

### 5. 博客
- 发布、点赞（Redis Set: `blog:liked:{blogId}`）、关注流推送、热度排行

### 6. 其他
- 签到：Redis BitMap
- 附近商铺：Redis GEO

## 代码约定

- 所有 API 返回值统一使用 `Result` 包装（`success` + `data` / `errorMsg`）
- application.yaml 中 `jackson.default-property-inclusion: non_null`，null 值字段不会被序列化
- Redis 所有 key 常量定义在 `RedisConstants`
- 前端参数通过 `util.getUrlParam()` 获取 URL 查询参数
- MyBatis-Plus 实体使用 Lombok `@Data` + `@Accessors(chain = true)`

## 注意事项

- 不要直接修改 Docker 容器内的文件，所有代码变更需重建镜像
- `application.yaml` 中的数据库/Redis 连接信息通过环境变量覆盖，Docker 环境变量定义在 `docker-compose.yml`
- 逻辑过期策略依赖 Redis 预热，新店铺需要通过 DB 兜底逻辑写入缓存（ShopServiceImpl 已实现）
- `AopContext.currentProxy()` 依赖 `@EnableAspectJAutoProxy(exposeProxy = true)`（已在主类配置）
- 前端 `nginx-1.18.0/` 已废弃，静态资源统一在项目根目录 `static/`
- 图片上传存储在 Docker 数据卷 `hmdp_uploads`，容器路径 `/app/data/imgs`
