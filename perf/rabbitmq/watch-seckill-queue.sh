#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

RABBITMQ_API="${RABBITMQ_API:-http://127.0.0.1:15672}"
RABBITMQ_USER="${RABBITMQ_USER:-hmdp}"
RABBITMQ_PASSWORD="${RABBITMQ_PASSWORD:-123456}"
RABBITMQ_VHOST="${RABBITMQ_VHOST:-/}"
INTERVAL="${INTERVAL:-1}"
DURATION="${DURATION:-120}"
RESULT_DIR="${RESULT_DIR:-$ROOT_DIR/perf-results/rabbitmq/watch-$(date +%Y%m%d-%H%M%S)}"
CSV_FILE="$RESULT_DIR/queue-metrics.csv"

MAIN_QUEUE="${MAIN_QUEUE:-hmdp.seckill.order.queue}"
RETRY_QUEUE="${RETRY_QUEUE:-hmdp.seckill.order.retry.queue}"
DLQ_QUEUE="${DLQ_QUEUE:-hmdp.seckill.order.dlq}"

mkdir -p "$RESULT_DIR"

urlencode() {
  python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$1"
}

fetch_queue_json() {
  local queue="$1"
  local encoded_vhost encoded_queue
  encoded_vhost="$(urlencode "$RABBITMQ_VHOST")"
  encoded_queue="$(urlencode "$queue")"
  curl -fsS -u "$RABBITMQ_USER:$RABBITMQ_PASSWORD" \
    "$RABBITMQ_API/api/queues/$encoded_vhost/$encoded_queue"
}

fetch_optional_queue_json() {
  local queue="$1"
  fetch_queue_json "$queue" 2>/dev/null || printf '{}'
}

parse_queue_json() {
  python3 - "$1" <<'PY'
import json
import sys

data = json.loads(sys.argv[1])

def rate(name):
    details = data.get(name) or {}
    value = details.get("rate", 0)
    return float(value or 0)

print(
    data.get("messages_ready", 0),
    data.get("messages_unacknowledged", 0),
    data.get("messages", 0),
    f"{rate('publish_details'):.2f}",
    f"{rate('deliver_get_details'):.2f}",
    f"{rate('ack_details'):.2f}",
    int((data.get("message_stats") or {}).get("publish", 0) or 0),
    int((data.get("message_stats") or {}).get("deliver_get", 0) or 0),
    int((data.get("message_stats") or {}).get("ack", 0) or 0),
)
PY
}

echo "RabbitMQ queue metrics"
echo "API: $RABBITMQ_API  vhost: $RABBITMQ_VHOST"
echo "Output: $CSV_FILE"
echo "Note: RabbitMQ Management API rates are moving averages and may lag by 1-3 seconds."

if ! fetch_queue_json "$MAIN_QUEUE" >/dev/null; then
  echo "Cannot query RabbitMQ Management API. Check management plugin, credentials, vhost, and queue name." >&2
  echo "API=$RABBITMQ_API vhost=$RABBITMQ_VHOST queue=$MAIN_QUEUE user=$RABBITMQ_USER" >&2
  exit 1
fi

printf "timestamp,main_ready,main_unacked,main_total,main_publish_rate,main_deliver_rate,main_ack_rate,main_publish_count,main_deliver_count,main_ack_count,retry_ready,retry_unacked,retry_total,retry_publish_rate,retry_deliver_rate,retry_ack_rate,retry_publish_count,retry_deliver_count,retry_ack_count,dlq_ready,dlq_unacked,dlq_total,dlq_publish_rate,dlq_deliver_rate,dlq_ack_rate,dlq_publish_count,dlq_deliver_count,dlq_ack_count\n" > "$CSV_FILE"

end_seconds=$((SECONDS + DURATION))
while true; do
  timestamp="$(date '+%Y-%m-%dT%H:%M:%S%z')"

  main_json="$(fetch_queue_json "$MAIN_QUEUE")"
  retry_json="$(fetch_optional_queue_json "$RETRY_QUEUE")"
  dlq_json="$(fetch_optional_queue_json "$DLQ_QUEUE")"

  read -r main_ready main_unacked main_total main_publish main_deliver main_ack main_publish_count main_deliver_count main_ack_count <<< "$(parse_queue_json "$main_json")"
  read -r retry_ready retry_unacked retry_total retry_publish retry_deliver retry_ack retry_publish_count retry_deliver_count retry_ack_count <<< "$(parse_queue_json "$retry_json")"
  read -r dlq_ready dlq_unacked dlq_total dlq_publish dlq_deliver dlq_ack dlq_publish_count dlq_deliver_count dlq_ack_count <<< "$(parse_queue_json "$dlq_json")"

  printf "%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s\n" \
    "$timestamp" \
    "$main_ready" "$main_unacked" "$main_total" "$main_publish" "$main_deliver" "$main_ack" "$main_publish_count" "$main_deliver_count" "$main_ack_count" \
    "$retry_ready" "$retry_unacked" "$retry_total" "$retry_publish" "$retry_deliver" "$retry_ack" "$retry_publish_count" "$retry_deliver_count" "$retry_ack_count" \
    "$dlq_ready" "$dlq_unacked" "$dlq_total" "$dlq_publish" "$dlq_deliver" "$dlq_ack" "$dlq_publish_count" "$dlq_deliver_count" "$dlq_ack_count" \
    >> "$CSV_FILE"

  printf "%s main ready=%s unacked=%s total=%s pub/s=%s deliver/s=%s ack/s=%s publish=%s ack=%s | retry total=%s | dlq total=%s\n" \
    "$timestamp" "$main_ready" "$main_unacked" "$main_total" "$main_publish" "$main_deliver" "$main_ack" "$main_publish_count" "$main_ack_count" "$retry_total" "$dlq_total"

  if [[ "$DURATION" -gt 0 && "$SECONDS" -ge "$end_seconds" ]]; then
    break
  fi
  sleep "$INTERVAL"
done
