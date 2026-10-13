#!/usr/bin/env bash
#
# 用「独立内存库」跑 e2e，绝不污染演示/开发数据（./data/contractdb）。
#
# 为什么需要它：e2e 里有菜单/角色/用户的管理类用例，跑在持久化库上会**真实删除**
# 角色→菜单/权限绑定；而种子数据用 count()==0 守卫，丢了就永远修不回来，
# 表现为登录后 menus/permissions 全空、侧边栏空白。用内存库可彻底避免。
#
# 用法：
#   bash scripts/run-e2e.sh                 # 跑全部 e2e
#   bash scripts/run-e2e.sh i18n            # 只跑匹配 i18n 的用例
#   PORT=3099 bash scripts/run-e2e.sh       # 指定端口（不指定则在 3005 起自动找空闲端口）
#
set -uo pipefail

# 防止 macOS 空闲睡眠把测试冻结：笔记本睡眠时进程被挂起，但 wall-clock 照走，
# 会集中爆发出大量超时假失败（曾出现：整套 e2e 跑 9.3 小时、42 个假失败、
# 单个用例"耗时 16 分钟"）。用 caffeinate 自我包裹，再以阻止睡眠的方式重跑本脚本。
if command -v caffeinate >/dev/null 2>&1 && [ -z "${CAFFEINATED:-}" ]; then
  export CAFFEINATED=1
  exec caffeinate -dims "$0" "$@"
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# 端口：未显式指定时自动挑选空闲端口。
# 为什么：默认 3005 若被别的实例（例如另一次并行的 e2e）占用，新实例会绑不上端口，
# 而就绪检查却可能打到「别人起的服务」上 → 测试实际跑在旧服务上，产生完全误导性的假失败。
FILTER="${1:-}"
if [ -z "${PORT:-}" ]; then
  for _p in $(seq 3005 3060); do
    if ! lsof -nP -iTCP:"$_p" -sTCP:LISTEN >/dev/null 2>&1; then
      PORT="$_p"; break
    fi
  done
fi
PORT="${PORT:-3005}"
JAR="$ROOT_DIR/backend/target/contract-management-1.0.0.jar"
LOG_DIR="${E2E_LOG_DIR:-$ROOT_DIR/target/e2e-logs}"
mkdir -p "$LOG_DIR"
APP_LOG="$LOG_DIR/e2e-app.log"

export JAVA_HOME="${JAVA_HOME:-$HOME/.sdkman/candidates/java/current}"

if [ ! -f "$JAR" ]; then
  echo "找不到 $JAR，请先执行: mvn -o clean package -DskipTests" >&2
  exit 1
fi

# 把 jar 复制到临时路径再运行：测试期间若有人执行 mvn clean package（会删掉 target/），
# 也不会击穿正在运行的应用 —— Spring Boot 是按需从 fat jar 惰性加载类的，
# jar 被替换/删除会导致后加载的类读不到（假失败）。
RUN_JAR="$LOG_DIR/app-under-test.jar"
cp -f "$JAR" "$RUN_JAR"

# 内存库：每次运行都是全新数据，种子数据完整（menus/permissions 正常）
echo "==> 启动应用（内存库，端口 ${PORT}）..."
java -jar "$RUN_JAR" \
  --server.port="$PORT" \
  --spring.datasource.url='jdbc:h2:mem:cms-e2e;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE' \
  > "$APP_LOG" 2>&1 &
APP_PID=$!

cleanup() {
  echo "==> 停止应用 (pid $APP_PID)"
  kill "$APP_PID" 2>/dev/null
  sleep 2
  kill -9 "$APP_PID" 2>/dev/null
}
trap cleanup EXIT

READY=no
for _ in $(seq 1 80); do
  if [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 3 "http://localhost:$PORT/" 2>/dev/null)" = "200" ]; then
    READY=yes; break
  fi
  sleep 3
done
if [ "$READY" != "yes" ]; then
  echo "应用未能就绪，日志尾部：" >&2
  tail -30 "$APP_LOG" >&2
  exit 1
fi
# 关键校验：确认监听该端口的就是我们刚启动的进程。
# 否则说明端口被别人占着，测试会打到旧服务上（曾因此产生过完全误导性的假失败）。
if command -v lsof >/dev/null 2>&1; then
  OWNER_PID="$(lsof -nP -iTCP:"$PORT" -sTCP:LISTEN -t 2>/dev/null | head -1)"
  if [ -n "$OWNER_PID" ] && [ "$OWNER_PID" != "$APP_PID" ]; then
    echo "端口 $PORT 由 pid $OWNER_PID 占用，而非本次启动的 pid $APP_PID；测试会打到错误的服务上，已中止。" >&2
    exit 1
  fi
fi
echo "==> 应用就绪：http://localhost:$PORT (pid $APP_PID)"

cd "$ROOT_DIR/tests" || exit 1
export npm_config_offline=true
# 必须用本地 binary（npx 会卡在网络上）
if [ -n "$FILTER" ]; then
  BASE_URL="http://localhost:$PORT" ./node_modules/.bin/playwright test "$FILTER" --config=playwright.deploy.config.js
else
  BASE_URL="http://localhost:$PORT" ./node_modules/.bin/playwright test --config=playwright.deploy.config.js
fi
E2E_EXIT=$?
echo "==> e2e 退出码: $E2E_EXIT"
exit $E2E_EXIT
