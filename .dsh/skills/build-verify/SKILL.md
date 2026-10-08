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
1. **前端 `vite build` 会卡死在压缩(minify)阶段 —— 已定位，有可行绕法。**
   现象：约 5196 个模块转换正常，随后在 minify 阶段挂住（`CPU≈0%`、长时间无输出）。此前曾误判为"内存不足"。
   真因：vite 调用 **esbuild 压缩的子进程会卡死**（`npx esbuild --version` 单独跑正常，是 0.25.12，但 vite 集成里挂住）。
   → **可行方案：`npx vite build --minify=false`**，约 33 秒完成，`dist/` 产物正常可用（文件偏大，功能不受影响）。
   - 机器只有 8GB 内存，仍建议加 `NODE_OPTIONS=--max-old-space-size=3072` 并放**后台**跑。
   - 若确实要压缩体积，改试 terser（`--minify=terser`），不要干等 esbuild。
   - 判据：3 分钟以上 `CPU≈0%` 且无新输出 = 卡住，立刻换上面的绕法，不要无限等待。
   - 另：前端路由是 `createWebHistory()`（HTML5 history 模式），任何静态部署都必须配 **SPA fallback**（未知路径回 index.html），否则深链接 404。
2. **管道会吞掉退出码。** `cmd 2>&1 | tail -20` 的退出码是 `tail` 的 `0`，不是 `cmd` 的。
   判断成败要看**输出内容/产物**，或 `set -o pipefail` / 取 `${PIPESTATUS[0]}`。
   （这是真实踩过的坑：构建其实失败了，只因加了 `| tail` 被误判为成功。）
3. **验证要独立**：改了 A 就用 A 的实测结果证明，不要拿无关命令的 `exit 0` 当证据。
4. 不要用 `timeout`（macOS 没这个命令）；不要 kill 别人的进程；不要改 `~/.dsh` 之外的配置。

## "完成"的定义
编译/构建通过 + 改动集中在任务范围内 + 给出可验证结论与遗留问题。
跑不起来就**如实说明卡在哪**，不要编造成功结果。
