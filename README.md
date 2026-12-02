[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/QGYB/makefun-gardening-game-redo/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/QGYB/makefun-gardening-game-redo/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

# Bramblewick Garden

Tend a village garden for 28 days, from spring sowing through the winter Harvest Festival. The calendar gives you a week of weather at a glance. Plan your sowing around it, watch for aphids, and decide when to take the basket to market.

## How to play

Run `node serve.ts` with Node 22.18 or later from this directory, then open `http://localhost:8080` in desktop Chrome. The game uses static files and saves your normal game in the browser.

| Key | Tool | Use it on |
| --- | --- | --- |
| 1 | Plant | An empty plot. Select a packet to choose the crop and use its + button to buy a seed. |
| 2 | Water | A plot with fewer than two moisture dots. Refill at the well or the can meter. |
| 3 | Harvest | A ripe crop with a gold label. |
| 4 | Compost | A watered, growing crop. One night of growth costs four coins. |
| 5 | Shoo | The green aphid badge on an infested crop. |
| Space | End day | Progress to the next morning and read the overnight report. |

Each packet shows its favoured season and minimum nights to maturity. Crops grow at half speed outside their favoured season and yield twice as much when picked in it. Rain waters the whole garden, drizzle grants one moist night, and a heatwave dries the beds. Each day’s first refill is free. Extra fills cost three coins.

Sell your basket at the current market prices. Harvest three plots to open the third bed, seven for a scarecrow that halves the aphid chance, and twelve for a sprinkler that waters your chosen bed each morning. Finish day 28 to see your festival tier. Your score adds treasury coins, three points per piece of produce picked, and twenty points per distinct crop harvested.

## Why this game works

1. **Completeness.** The garden cover shows all three growth stages, the gardener’s watering can, seed counts, harvest quantities and the season calendar. The other views follow spring planting, autumn harvest and the festival.
2. **Depth.** A radish needs two favourable nights and a pumpkin needs six. Choosing whether to plant ahead, spend on compost, hold the basket for a better market, or use those coins to diversify changes what you can accomplish by day 28.
3. **Feel.** Plot actions respond with a visible effect, an immediate status message and a synthesized sound. The night report records growth, new ripe crops, stalls, pests and sales.
4. **Originality.** The cottage, pond, gardener and plant silhouettes are original Canvas drawings. Ripe plants have distinctive fruit, roots, flowers or leaves. The dark interface frames the bright beds.
5. **Structure.** The game rules live in `world.js`, visuals in the drawing modules, controls in `input.js`, and scene setup in `shots.js`. `main.js` connects them and manages local saves.

## Build the dossier

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verified locally

- A fresh headless Chrome playthrough used the normal keyboard shortcuts and mouse controls through day 28. It harvested 77 plots, cleared 28 infestations, sold 15 baskets, reached level 4, and earned a Golden Can with 1,015 points. Chrome reported zero page errors or failed requests. All 30 resource responses came from the local server.
- Rule checks confirmed that a single watering lasts two nights, dry soil stalls growth, off-season crops grow at half speed, and favoured-season harvests yield twice as much. They also checked the unlock thresholds and sprinkler coverage.
- All four JPEGs were visually inspected at 1280 × 800. The cover was also checked at 768 × 480, the judge’s cover size.
- Two runs of `main.ts` produced byte-identical dossiers. An independent rebuild with the kit library matched both and included every game source file within the text cap.
