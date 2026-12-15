# 更新記錄

本專案所有值得一提的改動都記在這裡，版本號遵循[語義化版本](https://semver.org/lang/zh-TW/)。`data/` 裡的數字從 1.0.0 起沒有變過。[English](CHANGELOG.md) · [简体中文](CHANGELOG.zh-CN.md)

## 1.0.2 — 文件

- 資料不變：所有 CSV 和 JSON 檔案與 1.0.0 逐位元組相同。
- npm 頁面改為顯示英文說明；簡體、繁體中文說明改名為 `README_zh-CN.md`、`README_zh-Hant.md`。
- README：加 Hugging Face 上這份資料集的連結。

## 1.0.1 — 發版流程

- 資料不變：所有 CSV 和 JSON 檔案與 1.0.0 逐位元組相同。
- 發版改為從 GitHub Actions 暫存到 npm（Trusted Publishing，帶來源證明），維護者用兩步驗證批准後才公開。
- 持續整合在 Node 20、22、24 上跑檢查，並確認 CSV 檔案與建置結果一致。
- README：加 npm 徽章和發版說明。

## 1.0.0 — 第一個版本

- 德州撲克全部 169 手、短牌全部 81 手起手牌在 2～9 人桌的翻牌前全押勝率：勝率、贏、平、排名和 95% 誤差範圍，誤差在 ±0.05 個百分點以內。
- 「後面有人更強」：每手牌、每種桌人數、後面還有幾個人沒說話時，其中至少一人拿著更強起手牌的機率。
- CSV 檔案（`data/*.csv`），以及未取整的完整原始結果（`data/raw/*.json`）。
- npm 套件：`equity`、`behind`、`ranking`、`hands` 直接查表；零依賴，支援 ESM 和 CommonJS，自帶 TypeScript 型別。
- 可復現：`scripts/compute.mjs` 每一格用固定種子，重跑得到完全相同的檔案；用 holdem-core 0.4.0 計算。
- 檢查：兩人對局與公開的精確值核對，每一格誤差都在 ±0.05 以內，每種桌人數下所有手牌的平均勝率正好是 1/N，「後面有人更強」與手工數出來的例子核對。
