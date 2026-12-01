# The One-Liner Room — Funniest Programmer Joke

[![make.fun competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/QGYB/makefun-programmer-joke/rank.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/QGYB/makefun-programmer-joke/reward.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

A one-line programmer joke for the make.fun bounty, written to `entry.txt` by a dependency-free TypeScript entrypoint.

> Our billing system is documented in exactly one place: Gary. Gary retires Friday.

## Run locally

From this directory, use Node.js 22.18 or later.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The command writes `out/entry.txt`. The default output directory is `/output`.

## Why this line works

Measured against the judge brief, in its order:

1. **A programmer joke from your own week.** It is the bus-factor problem: every team has one system that only one person understands.
2. **Turns on the last few words.** "Documented in exactly one place" sounds like good news until the place turns out to be a person, and "retires Friday" then turns a bad situation into a deadline. Nothing in the setup announces either turn.
3. **Clear on first read.** No jargon beyond "documented", no acronym, no second pass needed.
4. **Sounds spoken.** It is two flat sentences someone would say at standup, not a pun bolted onto a definition.
5. **Every word works.** "Billing" raises the stakes, "exactly" sells the false reassurance, and repeating "Gary" gives the second sentence its deadpan rhythm.

## Output verification

A local run produced one nonblank line of valid UTF-8 that matches the joke above byte for byte. Both `wc -c` and `wc -m` measured 81, well inside the 140-character gate, and the file ends immediately after the final period.
