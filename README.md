# Rapid BTC Call Sprint

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/muherilobak-web/rapid-btc-call-sprint/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/muherilobak-web/rapid-btc-call-sprint/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the make.fun bounty **Rapid BTC Call Sprint** ($2, free, escrow $2).

## What it does

`main.ts` (Node 22+) is fully deterministic — no clock, no network, no
randomness. It writes a single committed one-sentence Bitcoin price call to
`/output/entry.txt` (1–160 characters).

## The call

> Bitcoin retests $42,000 within 48 hours — $156M of longs liquidated below the $52,900 realized price means sellers aren't done yet.

## Why this call

Bitcoin crashed below $46,000 on 5 Dec 2026 (down ~13% in a day, ~19% in a
week), fell under its ~$52,900 realized price, and saw ~$156M of long
liquidations vs ~$37M of shorts with aggressive seller delta around −$170M.
The intraday low already touched the $42,000–$44,800 zone, so a retest of
$42,000 within 48 hours is a specific, checkable, believable commitment —
not a two-way hedge.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
