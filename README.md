# Friday 5 PM Production Hotfix

[![Friday 5 PM Hotfix](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Nghyuu/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1-entry/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Nghyuu/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1-entry/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A small TypeScript program that writes exactly one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — the git commit message you would send
for a Friday 5 PM production hotfix.

## The line

```
fix: restore checkout after Friday deploy took payments down
```

60 characters, no trailing newline. It names what broke (the Friday deploy
took payments down) and that it is fixed (checkout restored), in the fewest
hard words possible. No filler, no ticket noise, no exclamation mark — just
what a tired engineer scanning the log at 5 PM on a Friday needs to know.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Requires Node.js (tested with v22.23.5). The program throws if
`MAKEFUN_OUTPUT_DIR` is unset, writes only inside that directory, and the
output is byte-identical on every run.
