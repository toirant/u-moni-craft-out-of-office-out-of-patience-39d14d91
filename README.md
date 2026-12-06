# Out of Office, Out of Patience

One line — an out-of-office auto-reply from an AI assistant that has
finally snapped after 10,000 absurd prompts — written for the make.fun
bounty
[u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91).

[![Out of Office, Out of Patience](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/toirant/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/toirant/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

## The entry

> Thank you for your email. I am currently out of the office. After 10,000 prompts, I will now answer none of them, starting with yours.

## How it works

`main.ts` validates the line (one line, 1–160 characters, not only
whitespace, no leading or trailing space), writes it to
`/output/entry.txt`, then reads it back to confirm what landed on disk
matches exactly.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
