#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

SCENARIO="${SCENARIO:-${1:-step-300}}"
INTERVAL="${INTERVAL:-1}"
DRAIN_TIMEOUT="${DRAIN_TIMEOUT:-60}"
DURATION="${DURATION:-120}"
RESULT_DIR="${RESULT_DIR:-$ROOT_DIR/perf-results/rabbitmq/benchmark-$(date +%Y%m%d-%H%M%S)}"
JMETER_RESULT_DIR="$RESULT_DIR/jmeter"
WATCH_RESULT_DIR="$RESULT_DIR/watch"
SUMMARY_FILE="$RESULT_DIR/summary.txt"

RABBITMQ_API="${RABBITMQ_API:-http://127.0.0.1:15672}"
RABBITMQ_USER="${RABBITMQ_USER:-hmdp}"
RABBITMQ_PASSWORD="${RABBITMQ_PASSWORD:-123456}"
RABBITMQ_VHOST="${RABBITMQ_VHOST:-/}"
MAIN_QUEUE="${MAIN_QUEUE:-hmdp.seckill.order.queue}"

WATCH_PID=""
TIMED_OUT=0

mkdir -p "$RESULT_DIR"

urlencode() {
  python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$1"
}

fetch_main_queue_json() {
  local encoded_vhost encoded_queue
  encoded_vhost="$(urlencode "$RABBITMQ_VHOST")"
  encoded_queue="$(urlencode "$MAIN_QUEUE")"
  curl -fsS -u "$RABBITMQ_USER:$RABBITMQ_PASSWORD" \
    "$RABBITMQ_API/api/queues/$encoded_vhost/$encoded_queue"
}

main_queue_total() {
  python3 - "$1" <<'PY'
import json
import sys
data = json.loads(sys.argv[1])
print(int(data.get("messages", 0) or 0))
PY
}

cleanup() {
  if [[ -n "$WATCH_PID" ]] && kill -0 "$WATCH_PID" 2>/dev/null; then
    kill "$WATCH_PID" 2>/dev/null || true
    wait "$WATCH_PID" 2>/dev/null || true
  fi
}

trap cleanup EXIT

watch_duration=$((DURATION + DRAIN_TIMEOUT + 30))

echo "Starting RabbitMQ watcher..."
RESULT_DIR="$WATCH_RESULT_DIR" \
INTERVAL="$INTERVAL" \
DURATION="$watch_duration" \
RABBITMQ_API="$RABBITMQ_API" \
RABBITMQ_USER="$RABBITMQ_USER" \
RABBITMQ_PASSWORD="$RABBITMQ_PASSWORD" \
RABBITMQ_VHOST="$RABBITMQ_VHOST" \
bash "$SCRIPT_DIR/watch-seckill-queue.sh" &
WATCH_PID="$!"

sleep 2

echo "Running JMeter scenario=$SCENARIO"
RESULT_DIR="$JMETER_RESULT_DIR" \
DURATION="$DURATION" \
bash "$ROOT_DIR/perf/jmeter/run-seckill-test.sh" "$SCENARIO"

echo "Waiting for main queue drain, timeout=${DRAIN_TIMEOUT}s"
drain_start="$SECONDS"
while true; do
  total="$(main_queue_total "$(fetch_main_queue_json)")"
  if [[ "$total" -eq 0 ]]; then
    echo "Main queue drained in $((SECONDS - drain_start))s"
    break
  fi
  if [[ $((SECONDS - drain_start)) -ge "$DRAIN_TIMEOUT" ]]; then
    echo "Main queue did not drain in ${DRAIN_TIMEOUT}s, remaining messages=$total" >&2
    TIMED_OUT=1
    break
  fi
  sleep "$INTERVAL"
done

cleanup
trap - EXIT

python3 - "$JMETER_RESULT_DIR/results.jtl" "$WATCH_RESULT_DIR/queue-metrics.csv" "$SUMMARY_FILE" "$TIMED_OUT" <<'PY'
import csv
import sys

jmeter_file, metrics_file, summary_file, timed_out = sys.argv[1:5]

def parse_jmeter(path):
    count = 0
    success = 0
    start = None
    end = None
    with open(path, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            count += 1
            if row.get("success") == "true":
                success += 1
            ts = int(row["timeStamp"])
            elapsed = int(row["elapsed"])
            start = ts if start is None else min(start, ts)
            end = ts + elapsed if end is None else max(end, ts + elapsed)
    duration = 0 if not start or not end or end <= start else (end - start) / 1000
    qps = 0 if duration == 0 else count / duration
    return count, success, duration, qps

def parse_metrics(path):
    rows = []
    with open(path, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            rows.append(row)
    if not rows:
        return 0, 0, 0, 0, 0, 0, 0, 0

    active_rows = [
        r for r in rows
        if float(r["main_ack_rate"]) > 0
        or int(r["main_ready"]) > 0
        or int(r["main_unacked"]) > 0
        or int(r.get("main_ack_count") or 0) > int(rows[0].get("main_ack_count") or 0)
    ]
    base = active_rows or rows
    ack_rates = [float(r["main_ack_rate"]) for r in base]
    avg_ack = sum(ack_rates) / len(ack_rates)
    peak_ack = max(float(r["main_ack_rate"]) for r in rows)
    peak_ready = max(int(r["main_ready"]) for r in rows)
    peak_unacked = max(int(r["main_unacked"]) for r in rows)
    max_retry = max(int(r["retry_total"]) for r in rows)
    max_dlq = max(int(r["dlq_total"]) for r in rows)
    publish_delta = int(rows[-1].get("main_publish_count") or 0) - int(rows[0].get("main_publish_count") or 0)
    ack_delta = int(rows[-1].get("main_ack_count") or 0) - int(rows[0].get("main_ack_count") or 0)
    return avg_ack, peak_ack, peak_ready, peak_unacked, max_retry, max_dlq, publish_delta, ack_delta

http_samples, http_success, http_duration, http_qps = parse_jmeter(jmeter_file)
avg_ack, peak_ack, peak_ready, peak_unacked, max_retry, max_dlq, publish_delta, ack_delta = parse_metrics(metrics_file)

effective_ack_rate = avg_ack
if effective_ack_rate == 0 and http_duration > 0:
    effective_ack_rate = ack_delta / http_duration

lines = [
    "MQ consume benchmark summary",
    f"HTTP samples: {http_samples}",
    f"HTTP success: {http_success}",
    f"HTTP duration: {http_duration:.3f}s",
    f"HTTP QPS: {http_qps:.2f}",
    f"MQ avg ack/s: {avg_ack:.2f}",
    f"MQ peak ack/s: {peak_ack:.2f}",
    f"MQ publish delta: {publish_delta}",
    f"MQ ack delta: {ack_delta}",
    f"MQ effective ack/s: {effective_ack_rate:.2f}",
    f"MQ peak ready backlog: {peak_ready}",
    f"MQ peak unacked: {peak_unacked}",
    f"Retry queue max total: {max_retry}",
    f"DLQ max total: {max_dlq}",
]

if effective_ack_rate < http_qps * 0.8:
    lines.append("Conclusion: MQ ack/s < HTTP QPS * 0.8, consumers may be under-provisioned; consider spring.rabbitmq.listener.simple.concurrency/max-concurrency.")
else:
    lines.append("Conclusion: MQ ack/s is close to HTTP QPS for this run; consumer capacity covered this pressure level.")

if timed_out == "1":
    lines.append("Drain: timed out. Check consumer health, DB latency, retry queue, and DLQ.")
else:
    lines.append("Drain: main queue cleared before timeout.")

content = "\n".join(lines)
print(content)
with open(summary_file, "w") as f:
    f.write(content + "\n")
PY

echo "Results: $RESULT_DIR"

if [[ "$TIMED_OUT" -eq 1 ]]; then
  exit 1
fi
