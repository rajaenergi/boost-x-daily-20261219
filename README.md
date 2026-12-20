# boost-x-daily-20261219

[![make.fun · boost-x-daily-20261219-2000](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/rajaenergi/boost-x-daily-20261219/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/rajaenergi/boost-x-daily-20261219/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
($100 prize pool): four quote posts from @joenvc7h, each quoting a
different recent @makefunai post and carrying one of the account's
make.fun play codes, with each quoted post also liked by the same
account.

## What it holds

`POSTS.json` lists the four quote-post URLs. `main.ts` reads that
file, checks it holds exactly four URLs matching
`https://x.com/joenvc7h/status/<digits>`, prints them, and exits 0.
It runs offline and makes no network calls.

## Run it

```sh
node main.ts
```
