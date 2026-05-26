package com.hmdp.service.impl;

import cn.hutool.core.util.BooleanUtil;
import cn.hutool.core.util.StrUtil;
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import com.github.benmanes.caffeine.cache.Cache;
import com.hmdp.dto.Result;
import com.hmdp.entity.RedisData;
import com.hmdp.entity.Shop;
import com.hmdp.mapper.ShopMapper;
import com.hmdp.service.IShopService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;

import javax.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

import static com.hmdp.utils.RedisConstants.*;

/**
 * <p>
 *  服务实现类
 * </p>
 *
 */
@Slf4j
@Service
public class ShopServiceImpl extends ServiceImpl<ShopMapper, Shop> implements IShopService {
    @Resource
    private StringRedisTemplate stringRedisTemplate;
    @Resource
    private Cache<Long, Shop> shopLocalCache;

    @Override
    public Result queryById(Long id) {
        Shop shop = shopLocalCache.getIfPresent(id);
        if (shop != null) {
            return Result.ok(shop);
        }
        //缓存穿透
        //Shop shop=queryWithPassThrough(id);
        //互斥锁解决缓存击穿
        //Shop shop=queryWithMutex(id);
        //使用逻辑过期解决缓存击穿
        shop = queryWithLogicalExpire(id);
        if (shop == null) {
            return Result.fail("店铺不存在");
        }
        shopLocalCache.put(id, shop);
        //返回
        return Result.ok(shop);
    }
    @Override
    @Transactional
    public Result update(Shop shop) {
        Long id = shop.getId();
        if (id == null) {
            return Result.fail("店铺id不能为空");
        }
        //更新数据库
        updateById(shop);
        //删除缓存
        stringRedisTemplate.delete(CACHE_SHOP_KEY+id);
        shopLocalCache.invalidate(id);
        return Result.ok();
    }
    private Shop queryWithPassThrough(Long id) {
        String key = CACHE_SHOP_KEY + id;
        //从redis查询商铺缓存
        String shopJson = stringRedisTemplate.opsForValue().get(key);
        //判断是否存在有效数据
        if (StrUtil.isNotBlank(shopJson)) {
            //存在，直接返回商铺信息
            Shop shop = JSONUtil.toBean(shopJson, Shop.class);
            return shop;
        }
        //判断命中的是否是空值（防止缓存穿透）
        if (shopJson != null) {
            //命中空值，返回错误信息
            return null;
        }
        //不存在，根据id查询数据库
        Shop shop = getById(id);
        if (shop == null) {
            //不存在，将空值写入redis，并返回错误
            stringRedisTemplate.opsForValue().set(key, "", CACHE_NULL_TTL, TimeUnit.MINUTES);
            return null;
        }
        //存在，将商铺数据写入redis，并返回商铺信息
        stringRedisTemplate.opsForValue().set(key, JSONUtil.toJsonStr(shop), CACHE_SHOP_TTL, TimeUnit.MINUTES);
        return shop;
    }
    private Shop queryWithMutex(Long id) {
        String key = CACHE_SHOP_KEY + id;
        // 1、从redis中查询商铺缓存
        String shopJson = stringRedisTemplate.opsForValue().get(key);
        // 2、判断是否存在
        if (StrUtil.isNotBlank(shopJson)) {
            // 存在,直接返回
            return JSONUtil.toBean(shopJson, Shop.class);
        }
        //判断命中的值是否是空值
        if (shopJson != null) {
            //返回一个错误信息
            return null;
        }
        // 4.实现缓存重构
        //4.1 获取互斥锁
        String lockKey = "lock:shop:" + id;
        Shop shop = null;
        try {
            boolean isLock = tryLock(lockKey);
            // 4.2 判断否获取成功
            if(!isLock){
                //4.3 失败，则休眠重试
                Thread.sleep(50);
                return queryWithMutex(id);
            }
            //4.4 成功，根据id查询数据库
            shop = getById(id);
            // 5.不存在，返回错误
            if(shop == null){
                //将空值写入redis
                stringRedisTemplate.opsForValue().set(key,"",CACHE_NULL_TTL,TimeUnit.MINUTES);
                //返回错误信息
                return null;
            }
            //6.写入redis
            stringRedisTemplate.opsForValue().set(key,JSONUtil.toJsonStr(shop),CACHE_NULL_TTL,TimeUnit.MINUTES);

        }catch (Exception e){
            throw new RuntimeException(e);
        }
        finally {
            //7.释放互斥锁
            unlock(lockKey);
        }
        return shop;
    }
    private static final ExecutorService CACHE_REBUILD_EXECUTOR = Executors.newFixedThreadPool(10);
    public Shop queryWithLogicalExpire( Long id ) {
        String key = CACHE_SHOP_KEY + id;
        // 1.从redis查询商铺缓存
        String json = stringRedisTemplate.opsForValue().get(key);
        // 2.判断是否存在
        if (StrUtil.isBlank(json)) {
            // 命中空值标记，防止缓存穿透
            if (json != null) {
                return null;
            }
            // 查询数据库
            Shop shop = getById(id);
            if (shop == null) {
                // 写空值防缓存穿透
                stringRedisTemplate.opsForValue().set(key, "", CACHE_NULL_TTL, TimeUnit.MINUTES);
                return null;
            }
            // 写入 Redis 并返回
            saveShop2Redis(id, CACHE_SHOP_TTL);
            return shop;
        }
        // 4.命中，需要先把json反序列化为对象
        RedisData redisData = JSONUtil.toBean(json, RedisData.class);
        Shop shop = JSONUtil.toBean((JSONObject) redisData.getData(), Shop.class);
        LocalDateTime expireTime = redisData.getExpireTime();
        // 5.判断是否过期
        if(expireTime.isAfter(LocalDateTime.now())) {
            // 5.1.未过期，直接返回店铺信息
            return shop;
        }
        // 5.2.已过期，需要缓存重建
        // 6.缓存重建
        // 6.1.获取互斥锁
        String lockKey = LOCK_SHOP_KEY + id;
        boolean isLock = tryLock(lockKey);
        // 6.2.判断是否获取锁成功
        if (isLock){
            // 6.3.获取锁成功，再次检查缓存是否过期（double check）
            try {
                // 再次从redis查询商铺缓存
                String jsonAgain = stringRedisTemplate.opsForValue().get(key);
                if (StrUtil.isNotBlank(jsonAgain)) {
                    RedisData redisDataAgain = JSONUtil.toBean(jsonAgain, RedisData.class);
                    LocalDateTime expireTimeAgain = redisDataAgain.getExpireTime();
                    // 如果缓存未过期，说明已经被其他线程重建了
                    if (expireTimeAgain.isAfter(LocalDateTime.now())) {
                        // 缓存未过期，直接返回最新数据
                        Shop shopAgain = JSONUtil.toBean((JSONObject) redisDataAgain.getData(), Shop.class);
                        unlock(lockKey);
                        return shopAgain;
                    }
                }
                
                // 缓存确实过期，提交异步任务重建缓存
                CACHE_REBUILD_EXECUTOR.submit( ()->{
                    try{
                        //重建缓存
                        this.saveShop2Redis(id,20L);
                    }catch (Exception e){
                        throw new RuntimeException(e);
                    }finally {
                        unlock(lockKey);
                    }
                });
            } catch (Exception e) {
                unlock(lockKey);
                throw new RuntimeException(e);
            }
        }
        // 6.4.返回过期的商铺信息
        return shop;
    }

    /**
     * 缓存重建
     * @param id
     * @param expireSeconds
     */
    public void saveShop2Redis(Long id,Long expireSeconds){
        //查询店铺数据
        Shop shop = getById(id);
        if (shop == null) {
            shopLocalCache.invalidate(id);
            return;
        }
        //封装逻辑过期时间
        RedisData redisData = new RedisData();
        redisData.setData(shop);
        redisData.setExpireTime(LocalDateTime.now().plusSeconds(expireSeconds));
        //写入Redis
        stringRedisTemplate.opsForValue().set(CACHE_SHOP_KEY+id,JSONUtil.toJsonStr(redisData));
        shopLocalCache.put(id, shop);
    }

    @PostConstruct
    public void preheatShopCache() {
        CACHE_REBUILD_EXECUTOR.submit(() -> {
            log.info("开始 Redis 缓存预热...");
            try {
                List<Shop> shopList = list();
                if (shopList == null || shopList.isEmpty()) {
                    log.warn("数据库中无店铺数据，跳过预热");
                    return;
                }
                for (Shop shop : shopList) {
                    saveShop2Redis(shop.getId(), CACHE_SHOP_TTL);
                }
                log.info("Redis 缓存预热完成，共加载 {} 条店铺", shopList.size());
            } catch (Exception e) {
                log.error("Redis 缓存预热异常", e);
            }
        });
    }

    private boolean tryLock(String key){
        Boolean flag = stringRedisTemplate.opsForValue().setIfAbsent(key, "1", 10, TimeUnit.SECONDS);
        return BooleanUtil.isTrue(flag);
    }
    private void unlock(String key){
        stringRedisTemplate.delete(key);
    }
}
