#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

START_USER_ID="${START_USER_ID:-100001}"
USER_COUNT="${USER_COUNT:-100000}"
TOKEN_PREFIX="${TOKEN_PREFIX:-jmeter-token}"
TOKEN_TTL="${TOKEN_TTL:-7200}"
VOUCHER_ID="${VOUCHER_ID:-5}"
STOCK="${STOCK:-100000}"
WINDOW_SECONDS="${WINDOW_SECONDS:-86400}"
USERS_CSV="${USERS_CSV:-$SCRIPT_DIR/data/users.csv}"
RESP_FILE="${RESP_FILE:-/tmp/hmdp-jmeter-login-tokens.resp}"

read -r -a DOCKER_CMD <<< "${DOCKER_CMD:-docker}"
MYSQL_CONTAINER="${MYSQL_CONTAINER:-hmdp-mysql}"
REDIS_CONTAINER="${REDIS_CONTAINER:-hmdp-redis}"
RABBITMQ_CONTAINER="${RABBITMQ_CONTAINER:-hmdp-rabbitmq}"
MYSQL_DATABASE="${MYSQL_DATABASE:-hmdp}"
MYSQL_USER="${MYSQL_USER:-root}"
MYSQL_PASSWORD="${MYSQL_PASSWORD:-123456}"
MAIN_QUEUE="${MAIN_QUEUE:-hmdp.seckill.order.queue}"
RETRY_QUEUE="${RETRY_QUEUE:-hmdp.seckill.order.retry.queue}"
DLQ_QUEUE="${DLQ_QUEUE:-hmdp.seckill.order.dlq}"

now_ms="$(($(date +%s) * 1000))"
begin_ms="$((now_ms - 3600 * 1000))"
end_ms="$((now_ms + WINDOW_SECONDS * 1000))"

mkdir -p "$(dirname "$USERS_CSV")"

if [[ "${DOCKER_CMD[0]}" == "sudo" && -n "${DOCKER_SUDO_PASSWORD:-}" ]]; then
  printf '%s\n' "$DOCKER_SUDO_PASSWORD" | sudo -S -v >/dev/null
fi

echo "Generating $USER_COUNT tokens into $USERS_CSV"
python3 - "$START_USER_ID" "$USER_COUNT" "$TOKEN_PREFIX" "$TOKEN_TTL" "$USERS_CSV" "$RESP_FILE" <<'PY'
import sys

start = int(sys.argv[1])
count = int(sys.argv[2])
prefix = sys.argv[3]
ttl = sys.argv[4]
csv_path = sys.argv[5]
resp_path = sys.argv[6]

def bulk(value):
    data = str(value).encode()
    return b"$" + str(len(data)).encode() + b"\r\n" + data + b"\r\n"

def command(*parts):
    out = b"*" + str(len(parts)).encode() + b"\r\n"
    for part in parts:
        out += bulk(part)
    return out

with open(csv_path, "w", encoding="utf-8", newline="") as csv_file, open(resp_path, "wb") as resp_file:
    csv_file.write("userId,token\n")
    for user_id in range(start, start + count):
        token = f"{prefix}-{user_id}"
        key = f"login:token:{token}"
        csv_file.write(f"{user_id},{token}\n")
        resp_file.write(command("HSET", key, "id", user_id, "nickName", f"jmeter-{user_id}", "icon", ""))
        resp_file.write(command("EXPIRE", key, ttl))
PY

echo "Importing login tokens with redis-cli --pipe"
"${DOCKER_CMD[@]}" exec -i "$REDIS_CONTAINER" redis-cli --pipe < "$RESP_FILE"

echo "Resetting voucher=$VOUCHER_ID stock=$STOCK in MySQL"
"${DOCKER_CMD[@]}" exec -i "$MYSQL_CONTAINER" mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" <<SQL
delete from tb_voucher_order where voucher_id = ${VOUCHER_ID};
update tb_seckill_voucher
set stock = ${STOCK},
    begin_time = date_sub(now(), interval 1 hour),
    end_time = date_add(now(), interval 1 day)
where voucher_id = ${VOUCHER_ID};
SQL

echo "Resetting Redis seckill state"
"${DOCKER_CMD[@]}" exec "$REDIS_CONTAINER" redis-cli \
  del "seckill:order:${VOUCHER_ID}" "stream.orders" >/dev/null
"${DOCKER_CMD[@]}" exec "$REDIS_CONTAINER" redis-cli \
  set "seckill:stock:${VOUCHER_ID}" "$STOCK" >/dev/null
"${DOCKER_CMD[@]}" exec "$REDIS_CONTAINER" redis-cli \
  set "seckill:begin:${VOUCHER_ID}" "$begin_ms" >/dev/null
"${DOCKER_CMD[@]}" exec "$REDIS_CONTAINER" redis-cli \
  set "seckill:end:${VOUCHER_ID}" "$end_ms" >/dev/null

echo "Purging RabbitMQ queues if they exist"
"${DOCKER_CMD[@]}" exec "$RABBITMQ_CONTAINER" rabbitmqctl purge_queue "$MAIN_QUEUE" >/dev/null 2>&1 || true
"${DOCKER_CMD[@]}" exec "$RABBITMQ_CONTAINER" rabbitmqctl purge_queue "$RETRY_QUEUE" >/dev/null 2>&1 || true
"${DOCKER_CMD[@]}" exec "$RABBITMQ_CONTAINER" rabbitmqctl purge_queue "$DLQ_QUEUE" >/dev/null 2>&1 || true

echo "Prepared:"
echo "  voucherId=$VOUCHER_ID"
echo "  stock=$STOCK"
echo "  beginMs=$begin_ms"
echo "  endMs=$end_ms"
echo "  users=$USER_COUNT"
echo "  usersCsv=$USERS_CSV"
