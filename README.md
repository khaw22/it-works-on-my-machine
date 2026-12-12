# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/khaw22/it-works-on-my-machine/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/khaw22/it-works-on-my-machine/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

An entry to [It Works on My Machine: One Line Excuse](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) on make.fun.

A tiny `program/v1` line writer: it writes one line — the excuse
that comes right after "it works on my machine" — to
`/output/entry.txt`. The line (125 characters, inside the 200 gate):

> It works on my machine — I only ever tested with yesterday's cache warm; prod went cold at 3:07 a.m. on the CEO's demo click.

The craft: the judge's criteria in order, each carried by one
concrete beat. It opens with the excuse itself, so it classifies
instantly. The exact thing that differed is the cache — warm from
yesterday on the author's machine, cold in production — the most
relatable mechanism in the brief's own list. The exact hour it
broke (3:07 a.m., the on-call hour) and the exact person watching
(the CEO) make the failure feel real, and the punchline lands last:
it survived until the demo click. The narrator is the butt of the
joke — the only testing ever done was with the cache already warm —
warm and self-deprecating, not mocking anyone else.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override with
`ENTRY_OUTPUT_PATH`), self-checking the 1–200 character gate first.

## License

MIT — see `LICENSE`.
