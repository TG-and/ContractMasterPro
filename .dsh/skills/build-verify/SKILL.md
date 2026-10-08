---
name: build-verify
description: ContractMasterPro 的构建/验证纪律 + 本机已知环境坑（8GB 内存、管道吞退出码、前端 build 易卡死）。改完代码要自证时加载。
whenToUse: 改了代码需要验证、或要跑构建/测试/启动应用时。
---

# 构建与验证纪律 — ContractMasterPro

## 必须"自证"，不许"自述"
- 后端改动 → 跑 `cd backend && mvn -q clean package -DskipTests`。
- 前端改动 → 跑 `cd frontend && npm run build`。
- 汇报里给出**真实命令 + 真实结果**（BUILD SUCCESS / 编译了几个文件 / 报错原文）。
  不要说"应该没问题""理论上可行"。

## 本机环境坑（务必遵守）
1. **内存只有 8GB，swap 已接近打满。** 大规模前端 `vite build`（约 5000 模块）极易卡在
   `rendering chunks` 阶段：
   - 跑前端构建时加 `NODE_OPTIONS=--max-old-space-size=3072`，并放**后台**跑。
   - 判据：若 3 分钟以上 `CPU≈0%` 且无新输出 → 判为**内存导致的卡死**（不是代码错误），
     不要无限等待；改用更轻的验证（`npx vite build --minify=false`，或先只做后端验证），
     并在汇报里说明"前端生产构建因内存受限未能完成"。
2. **管道会吞掉退出码。** `cmd 2>&1 | tail -20` 的退出码是 `tail` 的 `0`，不是 `cmd` 的。
   判断成败要看**输出内容/产物**，或 `set -o pipefail` / 取 `${PIPESTATUS[0]}`。
   （这是真实踩过的坑：构建其实失败了，只因加了 `| tail` 被误判为成功。）
3. **验证要独立**：改了 A 就用 A 的实测结果证明，不要拿无关命令的 `exit 0` 当证据。
4. 不要用 `timeout`（macOS 没这个命令）；不要 kill 别人的进程；不要改 `~/.dsh` 之外的配置。

## "完成"的定义
编译/构建通过 + 改动集中在任务范围内 + 给出可验证结论与遗留问题。
跑不起来就**如实说明卡在哪**，不要编造成功结果。
