#!/usr/bin/env bash
#
# ContractMasterPro 单端口部署启动脚本
#
# 用法：
#   scripts/start-deploy.sh              # 若 jar 不存在则先构建，然后前台启动
#   scripts/start-deploy.sh --build      # 强制重新构建后再启动
#   scripts/start-deploy.sh --no-build   # 只启动（jar 必须已存在）
#
#   PORT=8090 scripts/start-deploy.sh    # 指定端口
#
# 启动后访问 http://localhost:<端口> 即为完整系统（前端 SPA + /api 由同一端口提供）。
# 前台运行，Ctrl-C 停止。数据持久化在仓库根目录的 ./data/contractdb（H2 文件库）。
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

JAR="$ROOT_DIR/backend/target/contract-management-1.0.0.jar"
MODE="${1:-auto}"

# 本机内存紧张：限制 Maven 堆，且绝不能用 clean（8GB 内存 + swap 见底时 clean 会换页卡死，
# 表现为长时间无输出的假死）。只做增量 package。
export MAVEN_OPTS="${MAVEN_OPTS:--Xmx640m -XX:MaxMetaspaceSize=256m}"

build() {
  echo "==> 构建后端（mvn -o package -DskipTests；不使用 clean）..."
  mvn -o package -DskipTests
}

case "$MODE" in
  --build)    build ;;
  --no-build) : ;;
  auto)
    if [ ! -f "$JAR" ]; then
      build
    fi
    ;;
  *)
    echo "未知参数: $MODE" >&2
    echo "用法: $0 [--build|--no-build]（可用 PORT=<端口> 指定端口）" >&2
    exit 1
    ;;
esac

if [ ! -f "$JAR" ]; then
  echo "找不到可执行 jar: $JAR" >&2
  echo "请先执行: mvn -o package -DskipTests" >&2
  exit 1
fi

# 自动挑选空闲端口。
# 默认端口 8080 在本机常被第三方应用占用（实测被腾讯会议 TencentMeeting 占用），
# 硬绑会启动失败或让用户"打不开页面却看不到原因"，因此显式探测：
#   - 若用 PORT 指定了端口，则校验该端口空闲，被占则报错退出（不静默换端口）；
#   - 未指定则从 8080 起向上找一个空闲端口，并把最终地址打印出来。
port_in_use() { lsof -ti tcp:"$1" >/dev/null 2>&1; }

if [ -n "${PORT:-}" ]; then
  if port_in_use "$PORT"; then
    echo "端口 ${PORT} 已被占用（占用进程: $(lsof -ti tcp:"${PORT}" | head -1)），请换一个或先释放。" >&2
    exit 1
  fi
else
  PORT=""
  for p in $(seq 8080 8150); do
    if ! port_in_use "$p"; then PORT="$p"; break; fi
  done
  if [ -z "$PORT" ]; then
    echo "8080-8150 内没有空闲端口，请用 PORT=<端口> 指定。" >&2
    exit 1
  fi
  if [ "$PORT" != "8080" ]; then
    echo "提示: 8080 已被占用（常见于腾讯会议等应用），已自动改用 ${PORT}。" >&2
  fi
fi

# 把 jar 复制到稳定路径再启动：运行中的 JVM 会按需从 jar 惰性读取静态资源，
# 若期间执行 mvn package 就地重写同一个 jar，后续静态资源读取会失败/挂死
# （已实测症状：登录等 API 照常返回 200，但首页 30 秒无响应、浏览器白屏）。
# 复制后启动可让构建不再击穿运行中的应用。
RUN_JAR="$(mktemp -t contractmasterpro-XXXXXX).jar"
cp -f "$JAR" "$RUN_JAR"

cat <<EOF
============================================================
  ContractMasterPro 单端口部署
  访问地址:     http://localhost:${PORT}
  默认账号:     admin / admin123
  数据目录:     $ROOT_DIR/data/contractdb
  停止服务:     按 Ctrl-C
============================================================
EOF

exec java -jar "$RUN_JAR" --server.port="${PORT}"
