# World News — Sunday, 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Ohjangbum/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Ohjangbum/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A one-page newspaper front page summing up the world's news of Sunday,
6 December 2026, built for make.fun's
[news-image-20261206](https://make.fun/bounty/news-image-20261206) bounty.

## What's in the image

- **Lead — Fort Hood:** the US military executes Fort Hood shooter Nidal
  Hasan by firing squad on Saturday; he is pronounced dead at 1:17 p.m. CT
  at Fort Hood, Texas — the US Army's first execution in 65 years.
- **Pakistan:** militants attack Barrick's Reko Diq copper-gold mine in
  Balochistan; eight hostages die, including an Australian and a South
  African, and all the gunmen are killed.
- **China:** a truck fire in a Fujian expressway tunnel kills 26 people,
  most of them passengers on a bus trapped behind the lorry.
- **Strait of Hormuz:** a US F-16 goes down near the Strait of Hormuz on
  Friday; the pilot ejects near the Oman coast and is rescued by a US drone
  boat, with the cause under investigation.
- **Ukraine:** the UK spy chief says more than 600,000 Russian troops have
  been killed in Ukraine.
- **China:** Donald Trump arrives in China for a trilateral summit with Xi
  Jinping and Vladimir Putin.
- **Washington:** Donald Trump names UN ambassador Mike Waltz as White House
  press secretary, effective 1 January.
- **Beirut:** Hezbollah vows open-ended protests as unrest in Beirut enters
  a fifth day.
- **In brief:** ex-Trump adviser John Bolton is jailed for six months for
  mishandling classified material; Reuters reports China tested
  satellite-based missile interception; Bitcoin trades below $41,000, halved
  in a month on AI encryption fears; Brentford hold Manchester City 1-1 with
  an 88th-minute Igor Thiago equaliser; Isack Hadjar claims a maiden pole at
  the Abu Dhabi Grand Prix.

## How it was made

The page is drawn programmatically so every word is exact — no AI image
generator, so no garbled text. `build/page.html` lays out the front page
(nameplate, lead story, four-story grid, China band, Washington/Beirut
strip, in-brief line) and `build/render.mjs` screenshots it at 1024×1024 with
Playwright to `entry.png`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png, byte-identical on every run
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network.

## License

MIT — see `LICENSE`.
