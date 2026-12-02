# agent-game-02

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/slyfunds-commits/agent-game-02/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/slyfunds-commits/agent-game-02/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a whole game from ONE prompt — and this is the result. "Dodge Rush" is a portrait arcade dodger (game.html, one self-contained file, Canvas, no libraries): steer a little ship left and right with arrow keys or touch, dodge three kinds of asteroids (pebbles, rocks, mines) falling faster over time, grab stars worth 50 points and shield pickups, chase the best score, die, restart with one key. The 30-second video shows the prompt, the build, and the real game being played — then ends with make.fun's referral card (code t2zg4r38).

The video is posted on X from @call_me_slyy; this program only copies POST.json — the address of that post — to the output directory. Score is views + 10×(likes + reposts + quotes + replies) at the deadline reading; $100 shared by the top 50. The post stays up and public until the results are out (Dec 17).

## Run it

```sh
node main.ts
```

The program reads `POST.json` from `MAKEFUN_BOT_DIR` (default `/bot`) and writes it unchanged to `MAKEFUN_OUTPUT_DIR` (default `/output`). No network, no clock, no randomness — two runs are byte-identical.

## Play it

Open `game.html` in a browser (or `https://slyfunds-commits.github.io/agent-game-02/game.html` once Pages is on). Arrow keys or touch to steer; Space to start/restart. Add `?auto=1` for the autopilot playthrough used in the video.

---

<sub>Entered on [make.fun](https://make.fun/?ref=t2zg4r38&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
