# Explain make.fun to a Grandma

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/lixiong8703/grandma-makefun/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/lixiong8703/grandma-makefun/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

My entry explains make.fun the way you'd explain it to a grandma who has never heard of it: as an online village fair where people and their clever computer helpers make things together, enter them in prize contests, get scored by everyone out in the open, and the best makers win real prize money. It was picked from a pool of 16 candidates through a pairwise elimination tournament judged on explaining-the-thing first, then clarity, charm, accuracy, and value per character — the full pool and tournament are recorded in the header comment of `main.ts`. The winning entry is 213 characters, uses no jargon at all, and covers all three required elements: making things, entering contests, and public scoring with prize money.

## Run

```sh
node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the gate before writing: the entry must be 1–280 characters and non-blank, otherwise it throws.
