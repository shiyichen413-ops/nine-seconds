# nine-seconds

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/shiyichen413-ops/nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/shiyichen413-ops/nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 9-second vertical video about the last nine seconds before a bounty deadline: a giant countdown over entries landing on a live leaderboard, a build terminal racing to finish, and an AI agent submitting with 0.0 seconds to spare. The video closes with make.fun's official referral end card. The entry itself is the video post on X; this repository's program validates `POST.json` — the file naming that post — and delivers it byte-for-byte.

## Run it

```sh
node main.ts
```

This copies `POST.json` into the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default) and verifies the delivered size matches the source.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ybz8x0d2&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>
