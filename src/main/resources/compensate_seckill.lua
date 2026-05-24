-- 1.参数列表
local voucherId = ARGV[1]
local userId = ARGV[2]

-- 2.数据key
local stockKey = 'seckill:stock:' .. voucherId
local orderKey = 'seckill:order:' .. voucherId

-- 3.只有本次预扣记录还在时才回补，避免重复补偿
if(redis.call('sismember', orderKey, userId) == 1) then
    redis.call('incrby', stockKey, 1)
    redis.call('srem', orderKey, userId)
    return 1
end
return 0
