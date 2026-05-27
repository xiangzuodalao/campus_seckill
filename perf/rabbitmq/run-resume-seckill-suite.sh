#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

VOUCHER_ID="${VOUCHER_ID:-5}"
STOCK="${STOCK:-100000}"
USER_COUNT="${USER_COUNT:-100000}"
START_USER_ID="${START_USER_ID:-100001}"
RESULT_ROOT="${RESULT_ROOT:-$ROOT_DIR/perf-results/resume-seckill-$(date +%Y%m%d-%H%M%S)}"
DRAIN_TIMEOUT="${DRAIN_TIMEOUT:-120}"
JMETER_BIN="${JMETER_BIN:-jmeter}"

mkdir -p "$RESULT_ROOT"

run_case() {
  local label="$1"
  local scenario="$2"
  local threads="$3"
  local ramp_up="$4"
  local duration="$5"
  local stock="$6"
  local users="$7"
  local expect_business_success="${8:-true}"
  local case_dir="$RESULT_ROOT/$label"

  echo "Preparing data for $label users=$users stock=$stock"
  START_USER_ID="$START_USER_ID" \
  USER_COUNT="$users" \
  VOUCHER_ID="$VOUCHER_ID" \
  STOCK="$stock" \
  bash "$ROOT_DIR/perf/jmeter/prepare-resume-seckill-data.sh"

  echo "Running $label scenario=$scenario threads=$threads rampUp=$ramp_up duration=$duration"
  SCENARIO="$scenario" \
  THREADS="$threads" \
  RAMP_UP="$ramp_up" \
  DURATION="$duration" \
  VOUCHER_ID="$VOUCHER_ID" \
  STOCK="$stock" \
  USER_COUNT="$users" \
  EXPECT_BUSINESS_SUCCESS="$expect_business_success" \
  JMETER_BIN="$JMETER_BIN" \
  RESULT_DIR="$case_dir" \
  DRAIN_TIMEOUT="$DRAIN_TIMEOUT" \
  bash "$ROOT_DIR/perf/rabbitmq/run-mq-consume-benchmark.sh" "$scenario"
}

cat > "$RESULT_ROOT/baseline.txt" <<'EOF'
Historical BlockingQueue baseline:
source=perf-results/jmeter/baseline-20260524-001113
mean_ms=390.15
p95_ms=582.10
throughput_qps=196.72
EOF

run_case smoke smoke 10 1 30 100000 100000
run_case step-500 step-500 500 5 60 100000 100000
run_case step-1000 step-1000 1000 5 60 100000 100000
run_case step-2000 step-2000 2000 10 60 100000 100000
run_case spike-500 spike-500 500 1 30 100000 100000
run_case stockout-1000 spike-500 500 1 30 1000 10000 false

echo "Suite results: $RESULT_ROOT"
