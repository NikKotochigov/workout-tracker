#!/usr/bin/env bash
set -euo pipefail

URL="${API_HEALTH_URL:-http://127.0.0.1:3000/api/health}"
LOG_FILE="$(mktemp)"

cleanup() {
  if [[ -n "${SERVER_PID:-}" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
  rm -f "$LOG_FILE"
}
trap cleanup EXIT

node apps/api/dist/main.js >"$LOG_FILE" 2>&1 &
SERVER_PID=$!

for _ in $(seq 1 30); do
  if BODY="$(curl -fsS "$URL" 2>/dev/null)"; then
    echo "OK: $URL -> $BODY"
    exit 0
  fi
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "FAIL: сервер завершился до ответа на $URL" >&2
    cat "$LOG_FILE" >&2
    exit 1
  fi
  sleep 0.3
done

echo "FAIL: таймаут ожидания $URL" >&2
cat "$LOG_FILE" >&2
exit 1
