#!/usr/bin/env bash
set -euo pipefail

SCENARIO="${1:-smoke}"
JMETER_BIN="${JMETER_BIN:-jmeter}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
JMX_FILE="$SCRIPT_DIR/seckill-voucher-order.jmx"
USERS_CSV="${USERS_CSV:-$SCRIPT_DIR/data/users.csv}"
RESULT_DIR="${RESULT_DIR:-$ROOT_DIR/perf-results/jmeter/$SCENARIO-$(date +%Y%m%d-%H%M%S)}"

HOST="${HOST:-localhost}"
PORT="${PORT:-8081}"
PROTOCOL="${PROTOCOL:-http}"
VOUCHER_ID="${VOUCHER_ID:-10}"
AUTH_HEADER="${AUTH_HEADER:-authorization}"
EXPECT_BUSINESS_SUCCESS="${EXPECT_BUSINESS_SUCCESS:-true}"

case "$SCENARIO" in
  smoke)
    THREADS="${THREADS:-10}"
    RAMP_UP="${RAMP_UP:-1}"
    DURATION="${DURATION:-60}"
    ;;
  baseline)
    THREADS="${THREADS:-100}"
    RAMP_UP="${RAMP_UP:-10}"
    DURATION="${DURATION:-300}"
    ;;
  step-100)
    THREADS="${THREADS:-100}"
    RAMP_UP="${RAMP_UP:-10}"
    DURATION="${DURATION:-120}"
    ;;
  step-300)
    THREADS="${THREADS:-300}"
    RAMP_UP="${RAMP_UP:-20}"
    DURATION="${DURATION:-120}"
    ;;
  step-500)
    THREADS="${THREADS:-500}"
    RAMP_UP="${RAMP_UP:-30}"
    DURATION="${DURATION:-120}"
    ;;
  step-1000)
    THREADS="${THREADS:-1000}"
    RAMP_UP="${RAMP_UP:-45}"
    DURATION="${DURATION:-120}"
    ;;
  step-2000)
    THREADS="${THREADS:-2000}"
    RAMP_UP="${RAMP_UP:-60}"
    DURATION="${DURATION:-120}"
    ;;
  step-5000)
    THREADS="${THREADS:-5000}"
    RAMP_UP="${RAMP_UP:-90}"
    DURATION="${DURATION:-120}"
    ;;
  spike-5000)
    THREADS="${THREADS:-5000}"
    RAMP_UP="${RAMP_UP:-3}"
    DURATION="${DURATION:-60}"
    ;;
  spike-500)
    THREADS="${THREADS:-500}"
    RAMP_UP="${RAMP_UP:-1}"
    DURATION="${DURATION:-30}"
    ;;
  spike-10000)
    THREADS="${THREADS:-10000}"
    RAMP_UP="${RAMP_UP:-3}"
    DURATION="${DURATION:-60}"
    ;;
  *)
    echo "Unknown scenario: $SCENARIO" >&2
    echo "Valid scenarios: smoke, baseline, step-100, step-300, step-500, step-1000, step-2000, step-5000, spike-500, spike-5000, spike-10000" >&2
    exit 2
    ;;
esac

mkdir -p "$RESULT_DIR"

echo "Running scenario=$SCENARIO threads=$THREADS rampUp=$RAMP_UP duration=$DURATION voucherId=$VOUCHER_ID"
echo "Business success assertion: $EXPECT_BUSINESS_SUCCESS"
echo "Results: $RESULT_DIR"

"$JMETER_BIN" -n \
  -t "$JMX_FILE" \
  -l "$RESULT_DIR/results.jtl" \
  -e -o "$RESULT_DIR/html" \
  -Jhost="$HOST" \
  -Jport="$PORT" \
  -Jprotocol="$PROTOCOL" \
  -JvoucherId="$VOUCHER_ID" \
  -Jthreads="$THREADS" \
  -JrampUp="$RAMP_UP" \
  -Jduration="$DURATION" \
  -JusersCsv="$USERS_CSV" \
  -JauthHeader="$AUTH_HEADER" \
  -JexpectBusinessSuccess="$EXPECT_BUSINESS_SUCCESS" \
  -JresultsFile="$RESULT_DIR/summary.jtl"

echo "Done. Open $RESULT_DIR/html/index.html for the JMeter dashboard."
