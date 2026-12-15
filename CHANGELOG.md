# Changelog

All notable changes to this project are documented here. The project follows [Semantic Versioning](https://semver.org/). The numbers in `data/` have not changed since 1.0.0.

[简体中文](CHANGELOG.zh-CN.md) · [繁體中文](CHANGELOG.zh-Hant.md)

## 1.0.2 — documentation

- Data unchanged: every CSV and JSON file is byte for byte the same as in 1.0.0.
- The npm page now shows the English README; the Simplified and Traditional Chinese READMEs are renamed `README_zh-CN.md` and `README_zh-Hant.md`.
- README: link to the copy of the dataset on Hugging Face.

## 1.0.1 — release pipeline

- Data unchanged: every CSV and JSON file is byte for byte the same as in 1.0.0.
- Releases are now staged on npm from GitHub Actions (Trusted Publishing with provenance) and published only after a maintainer approves them with 2FA.
- CI runs the checks on Node 20, 22 and 24 and makes sure the CSV files match the build.
- README: npm badge and release notes.

## 1.0.0 — first release

- Preflop all-in equity of all 169 Texas Hold'em starting hands and all 81 Short Deck starting hands at 2 to 9 players: equity, win, tie, rank and the 95% margin of error, within ±0.05 percentage points.
- "Someone behind is better": for every hand, table size and number of players still to act, the chance that at least one of them holds a stronger hand.
- CSV files (`data/*.csv`) plus the full unrounded output (`data/raw/*.json`).
- npm package: `equity`, `behind`, `ranking` and `hands` look the numbers up; no dependencies, ESM and CommonJS, TypeScript types.
- Reproducible: `scripts/compute.mjs` with a fixed seed per cell regenerates the files exactly; computed with holdem-core 0.4.0.
- Checks: heads-up values against the published exact figures, every margin within ±0.05, the average over all hands equal to 1/N at every table size, and "someone behind" against cases counted by hand.
