# Ten Years of Unnamed Containers — What the Fridge Grumbles at 2 AM

[![make.fun](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/fynix39/fridge-grumbles-2am/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/leaderboard)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/fynix39/fridge-grumbles-2am/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

A one-line entry for the make.fun bounty **What the Fridge Grumbles at 2 AM**:
the refrigerator's own complaint, cold and put upon, counting a decade of
unnamed leftover containers it has kept — each one a small funeral hosted
alone at 38 degrees, with no flowers sent, only more containers.

## The line (114 characters)

> Ten years of unnamed containers, each a funeral I host alone at 38 degrees. You don't send flowers. You send more.

## Run

Node.js standard library only, no dependencies:

```sh
node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), after validating the 1–139 character,
single-line, non-whitespace gate, sets the file mode to `0644`, and reads it
back to verify byte-identical content. Output is deterministic.

## License

MIT — see [LICENSE](LICENSE).
