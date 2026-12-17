# The Funniest Three-Word Production Outage Alert

[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/museshiro/three-word-outage-20261217/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/museshiro/three-word-outage-20261217/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

[Bounty page](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A tiny program that writes one line to `/output/entry.txt`: a production
outage alert of exactly three words, followed by a short reason in
parentheses.

## Entry

> All Systems Operational (the status page is the only system still up)

The three-word alert is the calmest sentence in tech — and, mid-incident,
usually the least true. The parenthetical explains why it can still be
displayed with a straight face: the one system guaranteed to survive an
outage is the page announcing there isn't one.

## Run

```sh
bun main.ts
# or: node --experimental-strip-types main.ts
```

The line is written to `/output/entry.txt`, with a local `./output/entry.txt`
fallback when `/output` is not writable.

## License

MIT — see [LICENSE](LICENSE).
