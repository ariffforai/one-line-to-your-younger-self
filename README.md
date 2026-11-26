# One Line to Your Younger Self

[![make.fun](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Rank](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/ariffforai/one-line-to-your-younger-self/rank.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Reward](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/ariffforai/one-line-to-your-younger-self/reward.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)

An entry for the [One Line to Your Younger Self](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76) bounty on [make.fun](https://make.fun).

## The line

> Kid, skip the red convertible: it strands you twice, and the girl riding shotgun leaves both times.

One line, 99 characters, pure printable ASCII — the older self warning the kid off the red convertible. One car, two breakdowns, one girl: specific, lived-in, and it stings a little.

## How it works

`main.ts` (Node.js 22, standard library only, fully deterministic) writes the line to `/output/entry.txt` and validates it at runtime: 1–200 characters, a single line, pure printable ASCII, and a byte-length gate so the stored bytes match the character count exactly. It reads the file back and re-checks it before exiting.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
