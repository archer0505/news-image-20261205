# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**The world's news of Saturday, 5 December 2026, in one image.** A 1024×1024
newspaper front page: masthead, a UTC timeline, a numbers strip, and
twenty-seven stories, each with a headline and the key fact — drawn so an AI
picture editor can read the whole day from the image alone, with no news feed.

## The twenty-seven stories

Headline: **Papua unrest leaves 62 dead** — riots in Jayapura and Paniai,
Indonesia; 62 killed, 69 injured.

Grid (12):
1. **Gambians vote in marble ballot** — presidential election; 1.15M voters,
   Barrow seeks a third term.
2. **Grid strikes leave 8 regions dark** — Russian overnight strikes on
   Ukrainian power; Chernihiv without power in freezing cold.
3. **Fort Hood set for firing squad** — 1 p.m. CT; first US military
   execution since 1961 (Supreme Court cleared the way on 4 Dec).
4. **Doha Forum opens on global trust** — 24th forum; 6,750 people from
   126 nations.
5. **SpiceJet grounds all its flights** — no scheduled flights Dec 5–10;
   charters continue.
6. **Gales batter KZN coast** — roofs ripped off in KwaZulu-Natal; winds
   ease by noon.
7. **Exiles rally at Coromoto** — González joins Machado at the Guanare
   pilgrimage, days after his return from exile.
8. **Meloni speaks at Atreju** — Rome festival; Le Pen due on stage Sunday.
9. **16 sides play for World Cup** — eight UEFA play-off second legs;
   England lead Ukraine 4–0.
10. **Ebola cases pass 12,500** — outbreak across African countries;
    6,166 dead.
11. **Lagarde to chair WEF** — ECB chief Christine Lagarde elected chair of
    the World Economic Forum by board vote.
12. **Falcon 9 lifts off with NROL-132** — SpaceX launches spy satellites
    from Vandenberg at 19:48 UTC.

Also on Saturday (14): US sinks a 2nd Iran drone boat in Hormuz; Sydney cools
after a 40°C peak; Bolivia's diesel strike enters day six; Ukraine hits back
at a Russian arms plant; F1 Abu Dhabi qualifying at 14:00 UTC; CONCACAF W
final — Jamaica v Canada in Houston; Tokyo Grand Slam judo opens (394 judoka,
67 nations); Orlando Pirates v RS Berkane in the CAF Champions League;
Chelsea v Liverpool, 12:30 kick-off; 23 migrants die off Tunisia (reported
5 Dec); Modi joins the police chiefs' meet in Tirupati; World Soil Day and
International Volunteer Day; Thailand National Day; Hanukkah's first full day.

Date check: the Sarov blast (5 dead), the RBI repo-rate rise to 6.00% and the
Colombia boat blast were 4 Dec / 1 Dec news, so they are named in the footer
as deliberately left out.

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
the lead story — masthead "THE WORLD IN ONE DAY / Saturday 5 December 2026",
a UTC timeline strip, a numbers strip, the Papua headline with a large flame
over a map of Papua, twelve more stories in a grid with icons, a world-map
strip, a fourteen-item "also on Saturday" list, and a date-check footer.
The generator script is kept with the build notes, not in this repo.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
