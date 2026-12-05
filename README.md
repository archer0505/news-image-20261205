# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/archer0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**The world's news of Saturday, 5 December 2026, in one image.** A 1024×1024
newspaper front page: dark navy masthead, a UTC timeline, a numbers strip,
and thirty-five stories — thirteen with drawn scenes, twenty-two in brief —
drawn so an AI picture editor can read the whole day from the image alone,
with no news feed.

## The thirty-five stories

Headline: **Papua unrest leaves 62 dead** — riots in Jayapura and Paniai,
Indonesia; 62 killed, 69 injured.

Main stories (12, each with a drawn scene):
1. **Houthi missile downed over Riyadh** — coalition intercepts a ballistic
   missile aimed at the capital, third night in a row.
2. **Hostages seized at Reko Diq mine** — militants storm Barrick's
   copper-gold camp in Balochistan; hostage numbers disputed.
3. **Gambians vote in marble ballot** — presidential election; 1.15M voters,
   Barrow seeks a third term.
4. **Grid strikes leave 8 regions dark** — Russian overnight strikes on
   Ukrainian power; Chernihiv without power in freezing cold.
5. **Fort Hood set for firing squad** — 1 p.m. CT; first US military
   execution since 1961 (Supreme Court cleared the way on 4 Dec).
6. **Putin and Modi sign deals in Delhi** — oil, defence and trade pacts at
   the India–Russia summit.
7. **Leaflet plane buzzes Havana** — Canadian ultralight drops leaflets over
   Havana; Cuba scrambles a jet and protests.
8. **Bitcoin holds below $50,000** — $44,500 on Saturday after Friday's slide;
   worst week since 2022.
9. **Gukesh draws Game 9, still trails** — 41-move draw vs Sindarov in Geneva;
   Sindarov leads the title match 5.5–3.5.
10. **SpiceJet grounds all its flights** — no scheduled flights Dec 5–10;
    charters continue.
11. **Gales batter KZN coast** — roofs ripped off in KwaZulu-Natal; winds
    ease by noon.
12. **Falcon 9 lifts off with NROL-132** — SpaceX launches spy satellites
    from Vandenberg at 19:48 UTC.

Also on Saturday (22 in brief): US sinks a 2nd Iran drone boat in Hormuz;
Sydney cools after a 40°C peak; Bolivia's diesel strike enters day six;
Ukraine hits back at a Russian arms plant; F1 qualifying at Yas Marina
(14:00 UTC); CONCACAF W final — Jamaica v Canada in Houston; Tokyo Grand
Slam judo opens (394 judoka, 67 nations); Orlando Pirates v RS Berkane;
Chelsea v Liverpool (12:30 kick-off); 23 migrants die off Tunisia; exiles
rally at Coromoto; Nvidia misses SEC filing; US jobs shrink (payrolls
−6,000); Billie Holiday pardoned; Abby Choi killers get life; four cheetah
cubs born at Kuno; Meloni speaks at Atreju; 16 sides play for World Cup
(England lead Ukraine 4–0); Ebola cases pass 12,500 (6,166 dead); Lagarde
to chair WEF; Doha Forum opens (6,750 delegates); Thailand National Day.

Date check: the Sarov blast, the RBI repo-rate rise to 6.00%, the Colombia
boat blast, the Beirut grenade attack, Kim's China visit ending and the UN
Horn famine appeal were 1–4 Dec news, so they are named in the footer as
deliberately left out.

## How it works

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` to
`/output/entry.png`. No network, no randomness — two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/entry.png — 1024×1024 PNG, under 1 MiB
```

The image itself was drawn programmatically (Python + Pillow, vector-style
scenes, DejaVu Sans) so every word stays sharp at 1024 px: a dark navy
masthead — "Saturday 5 December 2026" — a UTC timeline strip, a numbers
strip, the Papua headline with a large flame over a map of Papua, twelve more
stories in a grid each with a drawn scene, a "why it matters" line and a
confidence tag, a world-map strip with numbered pins, a twenty-two-item
"also on Saturday" list in two columns, and a date-check footer with a
"how sure" legend. The generator script is kept with the build notes, not
in this repo.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
