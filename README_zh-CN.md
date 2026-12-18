# poker-starting-hand-equity

**德州扑克和短牌每一手起手牌在 2 到 9 人桌的翻牌前全押胜率，误差不超过 ±0.05 个百分点；另有「后面还没行动的人里，有人拿着比你好的牌」的概率。**
数据是 CSV 表格，也打包成一个查表用的 npm 包。生成数据的脚本一起开源，重跑得到的数一模一样。

[![CI](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml/badge.svg)](https://github.com/HoldemForge/poker-starting-hand-equity/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/poker-starting-hand-equity.svg)](https://www.npmjs.com/package/poker-starting-hand-equity)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

**直接看表：**免费的[德州扑克起手牌胜率表](https://holdemforge.com/zh/poker-starting-hand-chart/)把这些数画成热力图和可排序的排名表，还能按位置看。

**Hugging Face 上也有：**[HoldemForge/poker-starting-hand-equity](https://huggingface.co/datasets/HoldemForge/poker-starting-hand-equity)，每个 CSV 文件都能在网页上直接浏览。

**Kaggle 上也有：**[holdemforge/poker-starting-hand-equity](https://www.kaggle.com/datasets/holdemforge/poker-starting-hand-equity)。

[English](README.md) · [繁體中文](README_zh-Hant.md)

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

*德州扑克胜率（%），按牌桌人数。169 手起手牌全部在数据文件里。*

<p><img src="docs/holdem-equity-9.svg" alt="德州扑克 169 手起手牌翻牌前全下胜率热力图，九人桌" width="750"></p>

*热力图（九人桌）：颜色越深，这手牌在该人数下越强；对角线右上是同花，左下是不同花。用 `npm run heatmap` 重画。*

<details>
<summary>两人桌热力图</summary>

<p><img src="docs/holdem-equity-2.svg" alt="德州扑克 169 手起手牌翻牌前全下胜率热力图，两人桌" width="750"></p>

</details>

## 里面有什么

| 文件 | 内容 |
|---|---|
| `data/holdem-equity.csv` | 169 手 × 2～9 人：排名、胜率、赢、平分、95% 误差、模拟局数 |
| `data/holdem-behind.csv` | 169 手 × 2～9 人 × 后面还有 1 到 N−1 人：其中至少一人拿着更好的牌的概率 |
| `data/short-deck-equity.csv`、`data/short-deck-behind.csv` | 短牌的同样两份（81 手，36 张牌） |
| `data/raw/*.json` | 脚本的完整输出，没有四舍五入 |
| `scripts/compute.mjs` | 生成这些数据的脚本 |

**胜率文件**（`holdem-equity.csv`、`short-deck-equity.csv`）：每种人数、每手牌一行，同一人数里按从强到弱排。

| 列 | 类型 | 含义 |
|---|---|---|
| `players` | 整数，2～9 | 牌桌人数 |
| `rank` | 整数 | 这手牌在该人数下的排名，1 最强 |
| `hand` | 文本 | 起手牌类别：`AA`（对子）、`AKs`（同花）、`AKo`（不同花） |
| `equity_pct` | 数字 | 胜率（%）：赢下的底池加上分池分到的份额 |
| `win_pct` | 数字 | 独赢的局数占比（%） |
| `tie_pct` | 数字 | 分池的局数占比（%） |
| `margin95_pct` | 数字 | `equity_pct` 的 95% 误差（百分点） |
| `deals` | 整数 | 这一行模拟的局数 |

**「后面有人更强」文件**（`holdem-behind.csv`、`short-deck-behind.csv`）：

| 列 | 类型 | 含义 |
|---|---|---|
| `players` | 整数，2～9 | 牌桌人数 |
| `hand` | 文本 | 你的起手牌类别 |
| `players_behind` | 整数，1 到人数 − 1 | 你后面还没行动的人数 |
| `someone_behind_better_pct` | 数字 | 其中至少一人拿着更好的牌的概率（%） |

## 这些数是什么意思

- **胜率**：这手牌翻牌前全押，和 N−1 个拿随机两张牌的对手一路发到河牌；赢下的局数，加上平分时分到的那一份，除以总局数。没有弃牌、没有加注，比的是牌本身，不是打法。N 人桌上所有起手牌的平均胜率正好是 1/N。
- **后面有人比你强**：同样人数的桌上，胜率排名比你高的起手牌算「比你强」。后面还有 k 个人没行动时，数据给的是其中至少一人拿着这种牌的概率。他们的牌是随机的，不考虑会不会跟。已经行动过的人不在其中：他们要是加了注，牌就不能当随机牌看。
- **短牌**：去掉 2 到 5，只剩 36 张牌；同花大于葫芦，顺子大于三条，A-6-7-8-9 也算顺子。

## 在 JavaScript 里用

```sh
npm install poker-starting-hand-equity
```

```js
import { equity, behind, ranking, hands } from 'poker-starting-hand-equity';

equity('AKs', 9);
// → { hand: 'AKs', players: 9, game: 'holdem', equity: 0.2265, win: 0.2178, tie: 0.0192,
//     margin95: 0.0005, deals: 2678522, rank: 4, of: 169, top: 0.0166 }

behind('QQ', 9, 8);          // → 0.0768：枪口位拿 QQ，后面 8 人里有人拿 AA 或 KK 的概率
ranking(9).slice(0, 5);      // → ['AA', 'KK', 'QQ', 'AKs', 'JJ']
equity('JTs', 9, 'short-deck').rank;   // → 3
hands('short-deck').length;  // → 81
```

手牌按类别写：`AKs`（同花）、`AKo`（不同花）、`TT`（对子），大小写和两张牌的先后都不影响。`players` 是 2 到 9，玩法是 `'holdem'`（默认）或 `'short-deck'`。输入不对会抛出 `RangeError`，并说明错在哪。`import` 和 `require` 都能用，自带 TypeScript 类型，没有任何依赖：它只是查表，调用时不做任何模拟。

CSV 文件也在包里，比如 `poker-starting-hand-equity/data/holdem-equity.csv`。

## 怎么算出来的

- **引擎**：[holdem-core](https://github.com/HoldemForge/holdem-core) 0.4.0，我们开源的扑克算法库，1.3 亿种七张牌组合全部穷举验证过。
- **胜率**：蒙特卡洛模拟。每个格子先试算 20 万局，再按需要跑 78 万～384 万局，保证误差不超过 ±0.05 个百分点（95% 置信；每局的胜率在 0 到 1 之间，方差最多 p(1−p)）。
- **后面有人比你强**：每格 400 万局。每局记下你后面第一个拿着更好牌的人是第几个，所以「后面还有几人」的每一种情况都来自同一批发牌。
- **固定种子**：每个格子有自己的种子，重跑得到的文件一模一样。
- **自检**（`npm test`）：德州单挑胜率和公认的精确值对照（AA 85.2%、KK 82.4%、72o 34.6%、32o 32.3%）；每格误差都在 ±0.05 以内；每种人数下按组合数加权的平均胜率等于 1/N；「后面有人比你强」和能手算的情况对照（九人桌 QQ、后面 1 人：1225 手里有 12 手比它强）。

## 自己重跑

需要 Node.js 20 或更新版本。

```sh
git clone https://github.com/HoldemForge/poker-starting-hand-equity.git
cd poker-starting-hand-equity
npm ci
npm run compute equity holdem        # 10 核电脑约 20 分钟
npm run compute behind holdem        # 约 30 分钟
npm run compute equity short-deck    # 约 25 分钟
npm run compute behind short-deck    # 约 10 分钟
npm test                             # 重新生成 CSV 和包，再做自检
git diff --stat data/                # 没有任何变化：数字逐字节相同
```

算胜率时会用上除一个以外的全部 CPU 核心；算「后面有人更强」只用一个核心。

发新版：改 `package.json` 里的版本号，推一个 `vX.Y.Z` 版本标记，GitHub Actions 会跑完自检并通过可信发布（Trusted Publishing，不存任何令牌）把包暂存到 npm，维护者在 npmjs.com 上确认后正式发布。

## 许可

MIT。数据随便用；如果方便，请附上这个仓库或[胜率表](https://holdemforge.com/zh/poker-starting-hand-chart/)的链接。要引用这份数据，请用 [`CITATION.cff`](CITATION.cff)，或点 GitHub 页面右侧的「Cite this repository」。

---

由 [HoldemForge](https://holdemforge.com/zh/) 出品，一家独立的扑克软件工作室。同样免费：[德州扑克胜率计算器](https://holdemforge.com/zh/poker-odds-calculator/)（[源码](https://github.com/HoldemForge/poker-odds-calculator)）。
