package com.hmdp;

import cn.hutool.json.JSONUtil;
import com.baomidou.mybatisplus.extension.conditions.query.QueryChainWrapper;
import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import com.hmdp.dto.Result;
import com.hmdp.entity.Shop;
import com.hmdp.entity.ShopType;
import com.hmdp.service.impl.ShopServiceImpl;
import com.hmdp.service.impl.ShopTypeServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Arrays;
import java.util.List;

import static com.hmdp.utils.RedisConstants.CACHE_SHOP_KEY;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class HmDianPingApplicationTests {
    private static final String SHOP_TYPE_REDIS_KEY = "cache:shop-type:list";
    private static final String SHOP_TYPE_LOCAL_KEY = "all";

    @Mock
    private StringRedisTemplate stringRedisTemplate;

    @Mock
    private ValueOperations<String, String> valueOperations;

    private Cache<Long, Shop> shopLocalCache;
    private Cache<String, List<ShopType>> shopTypeLocalCache;

    @BeforeEach
    void setUp() {
        shopLocalCache = Caffeine.newBuilder().build();
        shopTypeLocalCache = Caffeine.newBuilder().build();
    }

    @Test
    void queryShopByIdReturnsLocalCacheWithoutRedis() {
        ShopServiceImpl shopService = new ShopServiceImpl();
        ReflectionTestUtils.setField(shopService, "stringRedisTemplate", stringRedisTemplate);
        ReflectionTestUtils.setField(shopService, "shopLocalCache", shopLocalCache);

        Shop shop = new Shop().setId(1L).setName("本地店铺");
        shopLocalCache.put(1L, shop);

        Result result = shopService.queryById(1L);

        assertTrue(result.getSuccess());
        assertSame(shop, result.getData());
        verifyNoInteractions(stringRedisTemplate);
    }

    @Test
    void queryShopByIdWritesLocalCacheAfterRemoteHit() {
        ShopServiceImpl shopService = spy(new ShopServiceImpl());
        ReflectionTestUtils.setField(shopService, "shopLocalCache", shopLocalCache);

        Shop shop = new Shop().setId(1L).setName("Redis店铺");
        doReturn(shop).when(shopService).queryWithLogicalExpire(1L);

        Result result = shopService.queryById(1L);

        assertTrue(result.getSuccess());
        assertSame(shop, result.getData());
        assertSame(shop, shopLocalCache.getIfPresent(1L));
    }

    @Test
    void updateShopInvalidatesRedisAndLocalCache() {
        ShopServiceImpl shopService = spy(new ShopServiceImpl());
        ReflectionTestUtils.setField(shopService, "stringRedisTemplate", stringRedisTemplate);
        ReflectionTestUtils.setField(shopService, "shopLocalCache", shopLocalCache);

        Shop shop = new Shop().setId(1L).setName("新店铺");
        shopLocalCache.put(1L, shop);
        doReturn(true).when(shopService).updateById(shop);

        Result result = shopService.update(shop);

        assertTrue(result.getSuccess());
        assertFalse(shopLocalCache.asMap().containsKey(1L));
        verify(stringRedisTemplate).delete(CACHE_SHOP_KEY + 1L);
    }

    @Test
    void queryShopTypesReturnsLocalCacheWithoutRedis() {
        ShopTypeServiceImpl shopTypeService = new ShopTypeServiceImpl();
        ReflectionTestUtils.setField(shopTypeService, "stringRedisTemplate", stringRedisTemplate);
        ReflectionTestUtils.setField(shopTypeService, "shopTypeLocalCache", shopTypeLocalCache);

        List<ShopType> types = Arrays.asList(new ShopType().setId(1L).setName("美食"));
        shopTypeLocalCache.put(SHOP_TYPE_LOCAL_KEY, types);

        Result result = shopTypeService.queryTypeList();

        assertTrue(result.getSuccess());
        assertSame(types, result.getData());
        verifyNoInteractions(stringRedisTemplate);
    }

    @Test
    void queryShopTypesWritesLocalCacheAfterRedisHit() {
        ShopTypeServiceImpl shopTypeService = new ShopTypeServiceImpl();
        ReflectionTestUtils.setField(shopTypeService, "stringRedisTemplate", stringRedisTemplate);
        ReflectionTestUtils.setField(shopTypeService, "shopTypeLocalCache", shopTypeLocalCache);

        List<ShopType> types = Arrays.asList(new ShopType().setId(1L).setName("美食"));
        when(stringRedisTemplate.opsForValue()).thenReturn(valueOperations);
        when(valueOperations.get(SHOP_TYPE_REDIS_KEY)).thenReturn(JSONUtil.toJsonStr(types));

        Result result = shopTypeService.queryTypeList();

        assertTrue(result.getSuccess());
        assertEquals(types, result.getData());
        assertEquals(types, shopTypeLocalCache.getIfPresent(SHOP_TYPE_LOCAL_KEY));
    }

    @Test
    void queryShopTypesWritesRedisAndLocalCacheAfterDbHit() {
        ShopTypeServiceImpl shopTypeService = spy(new ShopTypeServiceImpl());
        ReflectionTestUtils.setField(shopTypeService, "stringRedisTemplate", stringRedisTemplate);
        ReflectionTestUtils.setField(shopTypeService, "shopTypeLocalCache", shopTypeLocalCache);

        List<ShopType> types = Arrays.asList(new ShopType().setId(1L).setName("美食"));
        QueryChainWrapper<ShopType> queryChainWrapper = mock(QueryChainWrapper.class);
        when(stringRedisTemplate.opsForValue()).thenReturn(valueOperations);
        when(valueOperations.get(SHOP_TYPE_REDIS_KEY)).thenReturn(null);
        doReturn(queryChainWrapper).when(shopTypeService).query();
        when(queryChainWrapper.orderByAsc("sort")).thenReturn(queryChainWrapper);
        when(queryChainWrapper.list()).thenReturn(types);

        Result result = shopTypeService.queryTypeList();

        assertTrue(result.getSuccess());
        assertEquals(types, result.getData());
        assertEquals(types, shopTypeLocalCache.getIfPresent(SHOP_TYPE_LOCAL_KEY));
        verify(valueOperations).set(SHOP_TYPE_REDIS_KEY, JSONUtil.toJsonStr(types));
    }
}
