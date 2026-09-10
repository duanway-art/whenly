#!/bin/bash
# 启动官网本地预览，并在浏览器中打开
cd "$(dirname "$0")"
PORT="${1:-8080}"

if lsof -iTCP:"$PORT" -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "端口 $PORT 已有服务在运行，直接打开浏览器..."
else
  echo "正在启动本地服务器 http://127.0.0.1:$PORT"
  python3 -m http.server "$PORT" &
  SERVER_PID=$!
  sleep 0.5
  trap "kill $SERVER_PID 2>/dev/null" EXIT
fi

open "http://127.0.0.1:$PORT"

echo "按 Ctrl+C 可停止服务器（若由本脚本启动）"
wait
