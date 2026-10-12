#!/usr/bin/env bash
#
# ContractMasterPro 单端口部署启动脚本
#
# 用法：
#   scripts/start-deploy.sh            # 若 jar 不存在则先构建，然后前台启动
#   scripts/start-deploy.sh --build    # 强制重新构建后再启动
#   scripts/start-deploy.sh --no-build # 只启动（jar 必须已存在）
#
# 启动后访问 http://localhost:8080 即为完整系统（前端 SPA + /api 由同一端口提供）。
# 前台运行，Ctrl-C 停止。数据持久化在仓库根目录的 ./data/contractdb（H2 文件库）。
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

JAR="$ROOT_DIR/backend/target/contract-management-1.0.0.jar"
MODE="${1:-auto}"

build() {
  echo "==> 构建后端（mvn -o clean package -DskipTests）..."
  mvn -o clean package -DskipTests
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
    echo "用法: $0 [--build|--no-build]" >&2
    exit 1
    ;;
esac

if [ ! -f "$JAR" ]; then
  echo "找不到可执行 jar: $JAR" >&2
  echo "请先执行: mvn -o clean package -DskipTests" >&2
  exit 1
fi

cat <<EOF
============================================================
  ContractMasterPro 单端口部署
  访问地址:     http://localhost:8080
  默认账号:     admin / admin123
  数据目录:     $ROOT_DIR/data/contractdb
  停止服务:     按 Ctrl-C
============================================================
EOF

exec java -jar "$JAR"
