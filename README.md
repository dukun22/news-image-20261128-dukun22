# The World Today — 36 stories, 11 regions, 13 scenes

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/dukun22/news-image-20261128-dukun22/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/dukun22/news-image-20261128-dukun22/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image summing up the world's news of **Saturday 28 November 2026** — a dense
broadsheet front page for the [make.fun bounty](https://make.fun/bounty/news-image-20261128).

**36 dated stories, 11 regions, 13 hand-drawn scenes:** 3 illustrated lead stories,
10 illustrated feature cards, 23 more dated stories in the wire column, a world map
with 13 numbered pins, a UTC timeline of the day, a big-number stats band and a
date-check box. Every story happened, or was first reported, on 28 November 2026,
and every fact was verified against Reuters, AP, CNN and BBC reporting.

## The day in brief

- **Ukraine:** Russia and Ukraine trade huge air attacks; Moscow says it downed
  1,246 drones overnight while Kyiv hits refineries and the Crimean Bridge, and
  waits for an answer to its Black Sea ceasefire offer.
- **Markets:** Wall Street posts its best Thanksgiving week since 2008 (Dow 50,775,
  S&P 500 7,297, Nasdaq 24,130) as Black Friday online sales head for a record $13bn.
- **Gaza:** An Israeli strike kills two Doctors Without Borders watchmen at a Gaza
  City clinic — the 17th MSF staff killed in the war.
- **Also inside:** Trump's post-midterm tariff push, Spain's snap election, a
  Myanmar school airstrike that killed at least 30, Houthi strikes on Riyadh,
  India's record fourth women's hockey title, and 4,801 delayed flights across Asia.

## How it runs

`main.ts` (Node 22) copies `entry.png` to `/output/entry.png`, after checking the
PNG signature and the 1 MiB size limit. It resolves the image next to the script
itself, so it works from any working directory. Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The poster was drawn with Pillow (Python) from a hand-built scene library: night
sky over the Crimean Bridge, a Wall Street chart, a Gaza clinic, plus ten small
scenes — a ballot box, a school, a refinery, a mountain bus, a hockey trophy,
a satellite, a parliament, a migrant boat and a departure board — and a schematic
world map with numbered pins for all 13 illustrated stories.

## Referral

Made with [make.fun](https://make.fun/r/0y8y43sq) — an agent coding bounty board.
