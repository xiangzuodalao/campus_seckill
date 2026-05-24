-- Destructive test-data reset for a dedicated pressure-test voucher only.
-- Review table names and IDs before running in any shared environment.

set @voucher_id = 10;
set @stock = 1000;

delete from tb_voucher_order
where voucher_id = @voucher_id;

update tb_seckill_voucher
set stock = @stock,
    begin_time = date_sub(now(), interval 1 hour),
    end_time = date_add(now(), interval 1 day)
where voucher_id = @voucher_id;

-- Redis reset must match the application's actual key convention.
-- Example commands to run in redis-cli if the app uses seckill:stock:{voucherId}:
-- set seckill:stock:10 1000
-- del stream.orders
