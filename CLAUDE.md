# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

# 运行测试
mvn test
```

## 技术栈

Spring Boot 2.3.12 + MyBatis-Plus 3.4.3 + Redis 6.2 (Lettuce + Redisson 3.17.1) + MySQL 5.7 + Nginx 1.18 + Hutool 5.7。前端 Vue.js + Element UI，纯静态，Nginx 直接托管。

## Docker 架构

```
浏览器 :8080 → hmdp-nginx (static/ 静态文件 + /api/* → app:8081)
                      │
                hmdp-app :8081
                      │
              ┌───────┴───────┐
         hmdp-mysql :3306   hmdp-redis :6379
```

MySQL 首次启动自动执行 `db/hmdp.sql`。所有容器 `restart: unless-stopped`。

## 拦截器链路

`MvcConfig` 注册两级拦截器（order 决定执行顺序）：

| order | 拦截器 | 作用 | 拦截范围 |
|-------|--------|------|----------|
| 0 | `RefreshTokenInterceptor` | 从请求头取 token，查 Redis 获取用户并放入 `UserHolder`；刷新 token TTL | `/**` 全部路径 |
| 1 | `LoginInterceptor` | 校验 `UserHolder` 是否有用户，无则返回 401 | 排除 `/shop/**`、`/voucher/**`、`/shop-type/**`、`/upload/**`、`/blog/hot`、`/user/code`、`/user/login` |

**这意味着**：秒杀下单、关注、点赞、发布博客等写操作都需要登录；商铺查询、首页、验证码/登录是公开的。

## 核心架构决策

### 商铺缓存：逻辑过期策略（当前启用）

`ShopServiceImpl.queryById()` → `queryWithLogicalExpire(id)`。

- 缓存 value 不是直接存 Shop JSON，而是存 `RedisData` 包装对象（含 `data` + `expireTime`）
- 命中后检查 `expireTime`：未过期直接返回；已过期则先返回旧数据，再异步重建
- 重建时加互斥锁（`tryLock`/`unlock`，基于 `setIfAbsent`），获取锁后 double-check 缓存是否已被其他线程重建
- 启动时 `@PostConstruct preheatShopCache()` 预热所有店铺到 Redis
- 更新店铺时直接删除缓存 key（`cache:shop:{id}`）

备选策略（已注释，可切换）：`queryWithPassThrough`（防穿透）、`queryWithMutex`（互斥锁防击穿）。

### 秒杀：Lua 脚本 + 内存队列 + 异步写 DB

`VoucherOrderServiceImpl.seckillVoucher()`:

1. 前端请求 → 执行 `seckill.lua`（原子操作：校验库存 + 一人一单 + 扣库存 + `XADD` 写 Redis Stream）
2. Lua 返回值：0=成功，1=库存不足，2=重复下单
3. 成功后封装 `VoucherOrder` 对象放入 `ArrayBlockingQueue`（容量 1024×1024）
4. `@PostConstruct init()` 启动单线程 `VoucherOrderHandler`，阻塞消费队列 → 调 `createVoucherOrder()` 写 DB

**关键**：`proxy` 是静态字段，在第一次 `seckillVoucher` 调用时赋值 `(IVoucherOrderService) AopContext.currentProxy()`，后续 `VoucherOrderHandler` 通过它调 `@Transactional` 方法。依赖主类 `@EnableAspectJAutoProxy(exposeProxy = true)`。

秒杀券库存预存在 Redis key `seckill:stock:{voucherId}`，创建秒杀券时写入。

### 分布式锁

两种实现并存：
- `SimpleRedisLock`：基于 `setIfAbsent` 的自旋锁
- Redisson `RLock`：`redissonClient.getLock("lock:order:" + userId)`，用于一人一单防重

### 博客点赞

使用 Redis SortedSet（`blog:liked:{blogId}`），score 为点赞时间戳。点赞/取消点赞分别更新 DB（`liked = liked ± 1`）和 SortedSet。`/blog/hot` 按 `liked` 字段降序分页，每条记录还查一次 `blog:liked:{blogId}` 判断当前用户是否点赞（N+1 Redis 查询）。

### 关注流推送（Fan-out）

发布博客 → 查询粉丝列表 → 遍历粉丝，写入 `feed:{粉丝userId}` SortedSet（score=时间戳）。读取时 `ZREVRANGEBYSCORE` 滚动分页。

### 关注系统

关注/取关同时写 DB 和 Redis Set（`follow:{userId}`）。共同关注 = 两个 Set 的 `SINTER`。

## Redis Key 设计

| Key 模式 | 类型 | 用途 |
|----------|------|------|
| `login:code:{phone}` | String | 验证码，TTL 2min |
| `login:token:{token}` | Hash | 用户会话，TTL 25天 |
| `cache:shop:{id}` | String (JSON) | 商铺缓存，逻辑过期 30s |
| `lock:shop:{id}` | String | 商铺缓存重建互斥锁 |
| `seckill:stock:{voucherId}` | String (int) | 秒杀库存 |
| `seckill:order:{voucherId}` | Set | 秒杀已购用户（一人一单） |
| `blog:liked:{blogId}` | SortedSet | 点赞用户（score=时间戳） |
| `feed:{userId}` | SortedSet | 粉丝收件箱（score=时间戳） |
| `follow:{userId}` | Set | 关注用户集合 |
| `shop:geo:{typeId}` | GEO | 附近商铺 |
| `sign:{userId}:{yyyyMM}` | BitMap | 签到记录 |

## 代码约定

- 所有 API 返回值统一用 `Result` 包装（`Result.ok(data)` / `Result.fail(msg)`）
- `application.yaml` 配置 `jackson.default-property-inclusion: non_null`，null 字段不序列化
- Redis key 常量定义在 `RedisConstants`，不要硬编码
- 实体类使用 Lombok `@Data` + `@Accessors(chain = true)`
- 数据库/Redis 连接由环境变量覆盖，Docker 环境变量定义在 `docker-compose.yml`

## 注意事项

- `AopContext.currentProxy()` 只在 `@EnableAspectJAutoProxy(exposeProxy = true)` 下可用（主类已配置）
- 代码变更后需要重建 Docker 镜像，容器内文件不会被持久化
- 图片上传到 Docker 数据卷 `hmdp_uploads`（容器路径 `/app/data/imgs`）
- Lettuce 连接池默认 `max-active: 10, max-idle: 10, min-idle: 1`，高并发压测时注意可能的连接瓶颈
- `static/` 目录是前端静态资源，由 Nginx 直接托管，修改后无需重建后端
