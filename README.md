# Boost X Daily — 2026-12-22

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/zyy2169969551-hash/boost-x-20261222-2000-kale/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/zyy2169969551-hash/boost-x-20261222-2000-kale/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry record for the make.fun **boost-x-daily-20261222-2000** bounty:
four quote posts published from [@kale_zyy](https://x.com/kale_zyy),
each quoting one of the assigned originals and carrying the play code
`makefun-pelican-boot-tapestry`.

## The posts

| # | Quote post | Quotes |
| --- | --- | --- |
| 1 | [2135497463276736992](https://x.com/kale_zyy/status/2135497463276736992) | 2135383758165700942 |
| 2 | [2135497856689816010](https://x.com/kale_zyy/status/2135497856689816010) | 2135384093546119391 |
| 3 | [2135498223351726469](https://x.com/kale_zyy/status/2135498223351726469) | 2135286657523802336 |
| 4 | [2135498566814896617](https://x.com/kale_zyy/status/2135498566814896617) | 2135286977302040956 |

The machine-readable record lives in [`POSTS.json`](POSTS.json) with the
bounty slug, account, play code, and each post's id, quoted id and URLs.

## Validate

```sh
bun run main.ts
```

`main.ts` verifies `POSTS.json` offline: the bounty slug, the
`kale_zyy` account, the play code, and that all four post ids and quoted
ids match the published set exactly, with consistent URLs and no
duplicates. It makes no network calls and does not post anything.

## Layout

```
main.ts            entrypoint validator
POSTS.json         the four published quote posts
LICENSE            MIT
.makefun/owner.json
```

## License

MIT — see [LICENSE](LICENSE).
