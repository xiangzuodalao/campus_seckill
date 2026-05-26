package com.hmdp.service.impl;

import cn.hutool.core.util.StrUtil;
import cn.hutool.json.JSONUtil;
import com.github.benmanes.caffeine.cache.Cache;
import com.hmdp.dto.Result;
import com.hmdp.entity.ShopType;
import com.hmdp.mapper.ShopTypeMapper;
import com.hmdp.service.IShopTypeService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.List;

/**
 * <p>
 *  服务实现类
 * </p>
 *
 */
@Service
public class ShopTypeServiceImpl extends ServiceImpl<ShopTypeMapper, ShopType> implements IShopTypeService {
    private static final String SHOP_TYPE_CACHE_KEY = "cache:shop-type:list";
    private static final String SHOP_TYPE_LOCAL_CACHE_KEY = "all";
    
    @Resource
    private StringRedisTemplate stringRedisTemplate;
    @Resource
    private Cache<String, List<ShopType>> shopTypeLocalCache;
    
    @Override
    public Result queryTypeList() {
        List<ShopType> shopTypeList = shopTypeLocalCache.getIfPresent(SHOP_TYPE_LOCAL_CACHE_KEY);
        if (shopTypeList != null) {
            return Result.ok(shopTypeList);
        }
        
        // 从Redis查询商铺类型缓存
        String shopTypeListJson = stringRedisTemplate.opsForValue().get(SHOP_TYPE_CACHE_KEY);
        if (StrUtil.isNotBlank(shopTypeListJson)) {
            shopTypeList = JSONUtil.toList(shopTypeListJson, ShopType.class);
            shopTypeLocalCache.put(SHOP_TYPE_LOCAL_CACHE_KEY, shopTypeList);
            return Result.ok(shopTypeList);
        }
        
        // 不存在，查询数据库（按sort字段升序排列）
        shopTypeList = query().orderByAsc("sort").list();
        if (shopTypeList == null || shopTypeList.isEmpty()) {
            return Result.fail("商铺类型不存在！");
        }
        
        // 将商铺类型列表数据写入Redis
        stringRedisTemplate.opsForValue().set(SHOP_TYPE_CACHE_KEY, JSONUtil.toJsonStr(shopTypeList));
        shopTypeLocalCache.put(SHOP_TYPE_LOCAL_CACHE_KEY, shopTypeList);
        return Result.ok(shopTypeList);
    }
}
