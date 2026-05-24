-- Replace @voucher_id before running, or set it in your MySQL client.
set @voucher_id = 10;

-- 1. Successful order count for this seckill voucher.
select count(*) as order_count
from tb_voucher_order
where voucher_id = @voucher_id;

-- 2. Duplicate orders by the same user. Expected result: empty set.
select user_id, count(*) as order_count
from tb_voucher_order
where voucher_id = @voucher_id
group by user_id
having count(*) > 1;

-- 3. Remaining stock in the seckill voucher table.
select voucher_id, stock
from tb_seckill_voucher
where voucher_id = @voucher_id;

-- 4. One-row summary for quick manual comparison.
select
  (select count(*) from tb_voucher_order where voucher_id = @voucher_id) as order_count,
  (select stock from tb_seckill_voucher where voucher_id = @voucher_id) as remaining_stock;
