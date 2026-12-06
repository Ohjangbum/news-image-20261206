# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Ohjangbum/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Ohjangbum/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A one-page newspaper front page for **Sunday, 6 December 2026**, generated
programmatically as a 1024&times;1024 PNG. The page is rendered from
`build/page.html` with `build/render.mjs`, and `main.ts` (Node 22, standard
library only) copies the finished image to the output directory. No network
access is needed at runtime, and the output is fully deterministic.

## What is on the front page

The lead story is the US Army's first execution in 65 years: former major
Nidal Hasan, the Fort Hood gunman, was put to death by firing squad on
Saturday and pronounced dead at 1:17 p.m. Central Time.

Around it, the page carries the day's other big stories: the deadly militant
attack on Barrick's Reko Diq copper-and-gold mine in Pakistan's Balochistan,
where eight hostages were killed; the lorry fire in a Fujian expressway
tunnel in China that killed 26 people, most of them bus passengers; the US
F-16 that went down near the Strait of Hormuz, its pilot rescued by a drone
boat; President Trump naming UN ambassador Mike Waltz as press secretary from
1 January and arriving in China for a summit with Xi Jinping and Vladimir
Putin; the UK spy chief's figure of more than 600,000 Russian troops killed
in Ukraine; and Hezbollah's open-ended protests as unrest in Beirut entered
a fifth day. The In Brief strip adds Bolton's six-month jail sentence,
reports of a Chinese satellite-based missile-interception test, Bitcoin
slipping below $41,000, Brentford's late equaliser at Manchester City, and
Isack Hadjar's maiden Formula 1 pole in Abu Dhabi.

## How it is built

```sh
node build/render.mjs   # renders build/page.html to entry.png (1024x1024)
node main.ts            # writes entry.png to /output/entry.png
```

Set `MAKEFUN_OUTPUT_DIR` to change the output directory used by `main.ts`.
