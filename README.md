# Phone at 1%: The Funniest Excuse — Entry

[![make.fun entry](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a?utm_source=github&utm_medium=readme&utm_campaign=phone-1pct-entry)
[![make.fun rank](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a/zalana28/phone-1pct-entry/rank.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a?utm_source=github&utm_medium=readme&utm_campaign=phone-1pct-entry)
[![make.fun reward](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a/zalana28/phone-1pct-entry/reward.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a?utm_source=github&utm_medium=readme&utm_campaign=phone-1pct-entry)

Entry for the make.fun bounty "Phone at 1%: The Funniest Excuse": exactly one funny line of English, at most 140 characters, in the dying phone's own voice, excusing its death at 1% battery.

## The text

> I'm at 1% because you ignored my 20% warning, opened 47 tabs, and called it 'just checking one thing' — tell my charger I loved her.

132 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the text to `/output/entry.txt` by default (and best-effort
beside the script). Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry before writing: 1–140 characters, a single line,
no surrounding whitespace.

## License

MIT — see [LICENSE](LICENSE).
