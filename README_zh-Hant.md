# poker-starting-hand-equity

**德州撲克和短牌每一手起手牌在 2 到 9 人桌的翻牌前全押勝率，誤差不超過 ±0.05 個百分點；另有「後面還沒行動的人裡，有人拿著比你好的牌」的機率。**
資料是 CSV 表格，也打包成一個查表用的 npm 套件。生成資料的腳本一起開源，重跑得到的數一模一樣。

[![CI](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml/badge.svg)](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/poker-starting-hand-equity.svg)](https://www.npmjs.com/package/poker-starting-hand-equity)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

**直接看表：**免費的[德州撲克起手牌勝率表](https://holdemforge.com/zh-hant/poker-starting-hand-chart/)把這些數畫成熱力圖和可排序的排名表，還能按位置看。

**Hugging Face 上也有：**[HoldemForge/poker-starting-hand-equity](https://huggingface.co/datasets/HoldemForge/poker-starting-hand-equity)，每個 CSV 檔案都能在網頁上直接瀏覽。

**Kaggle 上也有：**[holdemforge/poker-starting-hand-equity](https://www.kaggle.com/datasets/holdemforge/poker-starting-hand-equity)。

[English](README.md) · [简体中文](README_zh-CN.md)

| 手牌 | 2 人 | 3 人 | 4 人 | 5 人 | 6 人 | 7 人 | 8 人 | 9 人 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AA | 85.2 | 73.5 | 63.8 | 55.8 | 49.2 | 43.5 | 38.7 | 34.6 |
| KK | 82.4 | 68.9 | 58.2 | 49.8 | 43.0 | 37.4 | 32.9 | 29.2 |
| QQ | 79.9 | 64.9 | 53.5 | 44.7 | 37.9 | 32.6 | 28.3 | 24.9 |
| AKs | 67.0 | 50.7 | 41.5 | 35.4 | 31.1 | 27.7 | 24.9 | 22.7 |
| AKo | 65.3 | 48.2 | 38.6 | 32.3 | 27.9 | 24.4 | 21.6 | 19.2 |
| JTs | 57.5 | 41.9 | 33.9 | 28.7 | 24.8 | 22.0 | 19.8 | 18.0 |
| 87s | 47.9 | 33.8 | 26.6 | 22.1 | 19.0 | 16.7 | 15.0 | 13.8 |
| 22 | 50.3 | 30.7 | 22.0 | 17.7 | 15.5 | 14.1 | 13.2 | 12.6 |
| 72o | 34.6 | 20.5 | 14.3 | 10.7 | 8.6 | 7.2 | 6.2 | 5.4 |

*德州撲克勝率（%），按牌桌人數。169 手起手牌全部在資料檔案裡。*

<p><img src="docs/holdem-equity-9.svg" alt="德州撲克 169 手起手牌翻牌前全下勝率熱力圖，九人桌" width="750"></p>

*熱力圖（九人桌）：顏色越深，這手牌在該人數下越強；對角線右上是同花，左下是不同花。用 `npm run heatmap` 重畫。*

<details>
<summary>兩人桌熱力圖</summary>

<p><img src="docs/holdem-equity-2.svg" alt="德州撲克 169 手起手牌翻牌前全下勝率熱力圖，兩人桌" width="750"></p>

</details>

## 裡面有什麼

| 檔案 | 內容 |
|---|---|
| `data/holdem-equity.csv` | 169 手 × 2～9 人：排名、勝率、贏、平分、95% 誤差、模擬局數 |
| `data/holdem-behind.csv` | 169 手 × 2～9 人 × 後面還有 1 到 N−1 人：其中至少一人拿著更好的牌的機率 |
| `data/short-deck-equity.csv`、`data/short-deck-behind.csv` | 短牌的同樣兩份（81 手，36 張牌） |
| `data/raw/*.json` | 腳本的完整輸出，沒有四捨五入 |
| `scripts/compute.mjs` | 生成這些資料的腳本 |

**勝率檔案**（`holdem-equity.csv`、`short-deck-equity.csv`）：每種人數、每手牌一行，同一人數裡按從強到弱排。

| 欄位 | 類型 | 含義 |
|---|---|---|
| `players` | 整數，2～9 | 牌桌人數 |
| `rank` | 整數 | 這手牌在該人數下的排名，1 最強 |
| `hand` | 文字 | 起手牌類別：`AA`（對子）、`AKs`（同花）、`AKo`（不同花） |
| `equity_pct` | 數字 | 勝率（%）：贏下的底池加上分池分到的份額 |
| `win_pct` | 數字 | 獨贏的局數占比（%） |
| `tie_pct` | 數字 | 分池的局數占比（%） |
| `margin95_pct` | 數字 | `equity_pct` 的 95% 誤差（百分點） |
| `deals` | 整數 | 這一行模擬的局數 |

**「後面有人更強」檔案**（`holdem-behind.csv`、`short-deck-behind.csv`）：

| 欄位 | 類型 | 含義 |
|---|---|---|
| `players` | 整數，2～9 | 牌桌人數 |
| `hand` | 文字 | 你的起手牌類別 |
| `players_behind` | 整數，1 到人數 − 1 | 你後面還沒行動的人數 |
| `someone_behind_better_pct` | 數字 | 其中至少一人拿著更好的牌的機率（%） |

## 這些數是什麼意思

- **勝率**：這手牌翻牌前全押，和 N−1 個拿隨機兩張牌的對手一路發到河牌；贏下的局數，加上平分時分到的那一份，除以總局數。沒有棄牌、沒有加註，比的是牌本身，不是打法。N 人桌上所有起手牌的平均勝率正好是 1/N。
- **後面有人比你強**：同樣人數的桌上，勝率排名比你高的起手牌算「比你強」。後面還有 k 個人沒行動時，資料給的是其中至少一人拿著這種牌的機率。他們的牌是隨機的，不考慮會不會跟。已經行動過的人不在其中：他們要是加了注，牌就不能當隨機牌看。
- **短牌**：去掉 2 到 5，只剩 36 張牌；同花大於葫蘆，順子大於三條，A-6-7-8-9 也算順子。

## 在 JavaScript 裡用

```sh
npm install poker-starting-hand-equity
```

```js
import { equity, behind, ranking, hands } from 'poker-starting-hand-equity';

equity('AKs', 9);
// → { hand: 'AKs', players: 9, game: 'holdem', equity: 0.2265, win: 0.2178, tie: 0.0192,
//     margin95: 0.0005, deals: 2678522, rank: 4, of: 169, top: 0.0166 }

behind('QQ', 9, 8);          // → 0.0768：槍口位拿 QQ，後面 8 人裡有人拿 AA 或 KK 的機率
ranking(9).slice(0, 5);      // → ['AA', 'KK', 'QQ', 'AKs', 'JJ']
equity('JTs', 9, 'short-deck').rank;   // → 3
hands('short-deck').length;  // → 81
```

手牌按類別寫：`AKs`（同花）、`AKo`（不同花）、`TT`（對子），大小寫和兩張牌的先後都不影響。`players` 是 2 到 9，玩法是 `'holdem'`（預設）或 `'short-deck'`。輸入不對會拋出 `RangeError`，並說明錯在哪。`import` 和 `require` 都能用，自帶 TypeScript 型別，沒有任何依賴：它只是查表，呼叫時不做任何模擬。

CSV 檔案也在套件裡，比如 `poker-starting-hand-equity/data/holdem-equity.csv`。

## 怎麼算出來的

- **引擎**：[holdem-core](https://github.com/HoldemForge/holdem-core) 0.4.0，我們開源的撲克演算法庫，1.3 億種七張牌組合全部窮舉驗證過。
- **勝率**：蒙特卡洛模擬。每個格子先試算 20 萬局，再按需要跑 78 萬～384 萬局，保證誤差不超過 ±0.05 個百分點（95% 信賴水準；每局的勝率在 0 到 1 之間，方差最多 p(1−p)）。
- **後面有人比你強**：每格 400 萬局。每局記下你後面第一個拿著更好牌的人是第幾個，所以「後面還有幾人」的每一種情況都來自同一批發牌。
- **固定種子**：每個格子有自己的種子，重跑得到的檔案一模一樣。
- **自檢**（`npm test`）：德州單挑勝率和公認的精確值對照（AA 85.2%、KK 82.4%、72o 34.6%、32o 32.3%）；每格誤差都在 ±0.05 以內；每種人數下按組合數加權的平均勝率等於 1/N；「後面有人比你強」和能手算的情況對照（九人桌 QQ、後面 1 人：1225 手裡有 12 手比它強）。

## 自己重跑

需要 Node.js 20 或更新版本。

```sh
git clone https://github.com/HoldemForge/poker-starting-hand-equity.git
cd poker-starting-hand-equity
npm ci
npm run compute equity holdem        # 10 核電腦約 20 分鐘
npm run compute behind holdem        # 約 30 分鐘
npm run compute equity short-deck    # 約 25 分鐘
npm run compute behind short-deck    # 約 10 分鐘
npm test                             # 重新生成 CSV 和套件，再做自檢
git diff --stat data/                # 沒有任何變化：數字逐位元組相同
```

算勝率時會用上除一個以外的全部 CPU 核心；算「後面有人更強」只用一個核心。

發新版：改 `package.json` 裡的版本號，推一個 `vX.Y.Z` 版本標記，GitHub Actions 會跑完自檢並透過可信發布（Trusted Publishing，不存任何權杖）把套件暫存到 npm，維護者在 npmjs.com 上確認後正式發布。

## 許可

MIT。資料隨便用；如果方便，請附上這個儲存庫或[勝率表](https://holdemforge.com/zh-hant/poker-starting-hand-chart/)的連結。要引用這份資料，請用 [`CITATION.cff`](CITATION.cff)，或點 GitHub 頁面右側的「Cite this repository」。

---

由 [HoldemForge](https://holdemforge.com/zh-hant/) 出品，一家獨立的撲克軟體工作室。同樣免費：[德州撲克勝率計算器](https://holdemforge.com/zh/poker-odds-calculator/)（[原始碼](https://github.com/HoldemForge/poker-odds-calculator)）。
