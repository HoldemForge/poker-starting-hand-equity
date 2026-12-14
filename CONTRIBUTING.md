# Contributing

Thanks for helping improve poker-starting-hand-equity. Issues, discussions and pull requests in English or Chinese are all welcome.

- **A number looks wrong?** [Open an issue](https://github.com/HoldemForge/poker-starting-hand-equity/issues/new/choose) with the game, hand and number of players, the value you expected and where it comes from (another calculator, a published table or your own simulation, with its settings).
- **A question, or something you built with the data?** Start a [discussion](https://github.com/HoldemForge/poker-starting-hand-equity/discussions).

## Setup

Requires Node.js 20 or later.

```sh
npm ci
npm test           # rebuilds the CSV files and the package from data/raw, then checks them
```

## Changing the numbers

The files in `data/` are generated. Never edit them by hand:

```sh
npm run compute equity holdem        # or: behind holdem, equity short-deck, behind short-deck
npm test
git diff --stat data/                # only the changes you meant
```

Every cell has its own fixed seed, so a rerun of unchanged code gives the same files byte for byte. A change to the method needs a `CHANGELOG.md` entry that says what changed and why, and a new version.

## Releases

Maintainers bump `version` in `package.json`, add a `CHANGELOG.md` section (and the Chinese changelogs), and push a matching `vX.Y.Z` tag. GitHub Actions runs the checks, stages the package on npm through Trusted Publishing and creates the release page with the CSV files attached; a maintainer approves the npm release on npmjs.com.

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
