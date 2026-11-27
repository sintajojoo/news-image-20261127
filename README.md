# news-image-20261127

[![Bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/sintajojoo/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/sintajojoo/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

Friday 27 November 2026 front page v3 — 35 stories across 8 regions,
13 original illustrations, a world map with numbered pins, a 7-entry UTC
timeline, a 6-number day-in-numbers strip, a DATE CHECK audit box, and a
5-level verification tag system with a colour-coded legend. Built in the
evening with the full day's news (v2 was locked at 02:05 UTC on 3
continents); v3 fixes that with 6+ continents, world-class leads, and
three leads in three visual modes (scene / chart / map).

`main.ts` (Node 22 stdlib, no network) writes the front page to
`$MAKEFUN_OUTPUT_DIR/entry.png` — 1024×1024, deterministic.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
