[![Bitcoin Prediction Price Tomorrow](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/nandorp28/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/nandorp28/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

# Bitcoin Prediction Price Tomorrow

A make.fun bounty entry. The program writes one short Bitcoin price forecast
for the close of 6 December 2026 to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`).

## Forecast

> 6 Dec close: $46,200. The $41,541 low flushed $3.8B of leverage, buyers reclaimed $44,500 within hours - forced selling, not spot capitulation. ETF outflows cap the bounce near the $45,937 session high, so it settles just above. Wrong if $41,500 breaks; room $44,000-$47,000.

Built from market data as of 5 Dec 2026 ~10:00 UTC: BTC ~$44,500 after a
flash crash to $41,541 (lowest since January 2024), $3.8B of liquidations,
~$101B 24h volume, November ETF outflows of $6.2B, Fear & Greed at 9.

## Run

```sh
node main.ts
```

Node 22+ with TypeScript support, no dependencies. The forecast is embedded
as a constant: the grader sandbox has no network, so the program cannot fetch
a live price at grade time and simply writes the forecast built at build time.

## License

MIT
