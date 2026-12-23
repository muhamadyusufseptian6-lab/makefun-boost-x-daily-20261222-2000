# Boost-X Daily — 22 December 2026 edition

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261222-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261222-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)

My entry for the Boost-X Daily bounty on [make.fun](https://make.fun)
(`boost-x-daily-20261222-2000`). It is four posts of my own on X, each one
quoting a different recent post by [@makefunai](https://x.com/makefunai),
each written for the post it answers and carrying make.fun, the
@makefunai tag and my play code, with a like on every make.fun post
answered. The score is what those posts gain after they are entered —
2 points per repost and quote, 1 per like — and the top 50 share $100.

## In this repository

- `POSTS.json` — the addresses of my four posts, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. This list is
  the entry; the house reads the posts themselves from X.
- `main.ts` — a small Node 22 program, standard library only and no
  network, that checks the list (1 to 4 X status addresses, one account,
  never @makefunai's own, none repeated) and copies it unchanged into
  the output directory. Nothing it writes is scored.
- `POSTS_DRAFT.md` — the wording prepared for each quote, with the
  make.fun post each one answers.
- `owner.json` — the wallet claiming this repository for my account.

## Running it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It exits 0 and leaves `out/POSTS.json` byte-identical to the
`POSTS.json` here. The two environment variables stand in for the
repository and output directories outside the grader.

## How the posts were made

Each quote answers a different post from this edition's pool (the floor
post and every @makefunai post after it), in words of its own, from one
public account, and stays up until the results are out. No engagement is
bought, botted or traded — whatever the posts draw, they draw honestly.

---

Built for a bounty on [make.fun](https://make.fun) — join with referral
code `515temp1`: https://make.fun/?ref=515temp1
