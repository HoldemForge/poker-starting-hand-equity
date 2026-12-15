# 更新记录

本项目所有值得一提的改动都记在这里，版本号遵循[语义化版本](https://semver.org/lang/zh-CN/)。`data/` 里的数字从 1.0.0 起没有变过。[English](CHANGELOG.md) · [繁體中文](CHANGELOG.zh-Hant.md)

## 1.0.2 — 文档

- 数据不变：所有 CSV 和 JSON 文件与 1.0.0 逐字节相同。
- npm 页面改为显示英文说明；简体、繁体中文说明改名为 `README_zh-CN.md`、`README_zh-Hant.md`。
- README：加 Hugging Face 上这份数据集的链接。

## 1.0.1 — 发版流程

- 数据不变：所有 CSV 和 JSON 文件与 1.0.0 逐字节相同。
- 发版改为从 GitHub Actions 暂存到 npm（Trusted Publishing，带来源证明），维护者用两步验证批准后才公开。
- 持续集成在 Node 20、22、24 上跑检查，并确认 CSV 文件与构建结果一致。
- README：加 npm 徽章和发版说明。

## 1.0.0 — 首个版本

- 德州扑克全部 169 手、短牌全部 81 手起手牌在 2～9 人桌的翻牌前全押胜率：胜率、赢、平、排名和 95% 误差范围，误差在 ±0.05 个百分点以内。
- 「后面有人更强」：每手牌、每种桌人数、后面还有几个人没说话时，其中至少一人拿着更强起手牌的概率。
- CSV 文件（`data/*.csv`），以及未取整的完整原始结果（`data/raw/*.json`）。
- npm 包：`equity`、`behind`、`ranking`、`hands` 直接查表；零依赖，支持 ESM 和 CommonJS，自带 TypeScript 类型。
- 可复现：`scripts/compute.mjs` 每一格用固定种子，重跑得到完全相同的文件；用 holdem-core 0.4.0 计算。
- 检查：两人对局与公开的精确值核对，每一格误差都在 ±0.05 以内，每种桌人数下所有手牌的平均胜率正好是 1/N，「后面有人更强」与手工数出来的例子核对。
