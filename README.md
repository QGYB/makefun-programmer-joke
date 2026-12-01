# The One-Liner Room — Funniest Programmer Joke

[![make.fun competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/QGYB/makefun-programmer-joke/rank.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/QGYB/makefun-programmer-joke/reward.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

A one-line programmer joke for the make.fun bounty, written to `entry.txt` by a dependency-free TypeScript entrypoint.

> We automated rollbacks. A deploy now takes eleven seconds, including the ten where it gets to believe in itself.

## Run locally

From this directory, use Node.js 22.18 or later.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The command writes `out/entry.txt`. The default output directory is `/output`.

## Output verification

The local run produced one nonblank line of valid UTF-8. Both `wc -c` and
`wc -m` measured 112, and the file ends immediately after the final period.
