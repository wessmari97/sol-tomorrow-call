# SOL Tomorrow: The Sharpest Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/wessmari97/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/wessmari97/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

An entry for the make.fun bounty [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).

A one-or-two-sentence Solana price call for tomorrow, with thesis and
invalidation. Written Saturday 5 December 2026 with SOL near $57.50 after a
flush to $52. This entry's call:

> SOL closes tomorrow near $54. After a capitulation flush to $52 and a weak bounce to $57, the trend is still down with BTC fragile and liquidations cascading, so rallies get sold. Invalidation: a daily close above $62.

## How it works

- `main.ts` — the entry program: writes the call to `/output/entry.txt`
  (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and checks it against the gate's
  1–300 character cap before writing.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
