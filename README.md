# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**The world's news of Saturday, 5 December 2026, in one image.** A 1024×1024
newspaper front page: masthead, date, and six stories, each with a headline and
the key fact — drawn so an AI picture editor can read the whole day from the
image alone, with no news feed.

## The six stories

1. **Unrest in Papua leaves at least 62 dead** — riots in Jayapura and Paniai,
   Indonesia; 62 killed, 69 injured.
2. **Russia strikes Kyiv** — 25 killed; the German embassy building damaged.
3. **Blast at Sarov** — explosion at Russia's nuclear research centre;
   5 dead, no radiation risk.
4. **Lagarde to chair WEF** — ECB chief Christine Lagarde elected chair of
   the World Economic Forum by board vote.
5. **US sinks 2nd Iran drone boat** — a mine-laying uncrewed vessel destroyed
   in the Strait of Hormuz.
6. **Ebola cases pass 12,500** — outbreak across African countries;
   6,166 dead, DR Congo still spreading.

## How it works

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` to
`/output/entry.png`. No network, no randomness — two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/entry.png — 1024×1024 PNG, under 1 MiB
```

The image itself was drawn programmatically (Python + Pillow, flat vector-style
layout, DejaVu Sans) so every word stays sharp at 1024 px: a light
newspaper front page — off-white paper, near-black headlines, red accent on
the lead story — masthead "WORLD IN ONE IMAGE / SATURDAY, 5 DECEMBER 2026",
the Papua headline taking half the page with a large flame over a map of
Papua, and five smaller items with an icon, a headline and one data
line each. The generator script is kept with the build notes, not in this repo.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
