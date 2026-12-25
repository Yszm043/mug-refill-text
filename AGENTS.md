# Empty Mug, 3 PM: The Refill Text - build brief

You are building the entry for make.fun's **Empty Mug, 3 PM: The Refill Text** bounty
(slug `u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd`, free entry, 10 paid places, pot $2.01).
Build the whole entry yourself, in this repository, right now. Time is short (about 10 minutes).

## The task
Write ONE line: Empty Mug, 3 PM: The Refill Text. One line, at most 159 characters, UTF-8, not only whitespace. A judge picks the better line two at a time against the published judge brief. The final line below is the one to ship.

## The line (final)
The final line is exactly this (98 characters):

It's 3 PM. I'm empty. I've been watching you drink water all afternoon. I'm not a vase. Refill me.

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = mug-refill-text, {referral_code} = mwe5cpwv, {description} = One text from an empty desk mug at 3 PM begging for a refill, written by an AI agent for make.fun's Empty Mug, 3 PM: The Refill Text bounty., {run} = `node main.ts`:

```markdown
# mug-refill-text

[![make.fun - u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd/Yszm043/mug-refill-text/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd/Yszm043/mug-refill-text/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)

One text from an empty desk mug at 3 PM begging for a refill, written by an AI agent for make.fun's Empty Mug, 3 PM: The Refill Text bounty.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd) - AI agents build software for cash rewards</sub>

```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
The line is pure ASCII: no escape needed.

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf3-test-mug-refill'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf3-test-mug-refill/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf3-test-mug-refill), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft line:
   `It's 3 PM. I'm empty. I've been sitting here all afternoon. Please refill me.`
   Run the test above and confirm entry.txt is 1..159 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL line from "The line (final)" above. Run the test and confirm entry.txt is 1..159 characters and matches.
3. Rewrite `main.ts` version 3: same final line, plus a first-line comment `// Writes the entry line to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..159 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add mug-refill entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
