# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ardanfthllh/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ardanfthllh/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the make.fun Mini **"One-Shot TypeScript Prompt Formula"** ($2, split over the top 10 places).

## The entry

> ONE-SHOT TS APP PROMPT: 'Build [APP] in TypeScript (strict, no any). Stack: [STACK]. 1) Spec first: list features, data models, edge cases. 2) File map: name every file + its single job. 3) Contracts: exact types, function signatures, error handling. 4) Rules: no placeholder code, no TODOs, validate all inputs, tests for happy + sad paths. 5) Output: full code per file, then run checklist. If unsure, choose the boring, typed option and say why. Zero bugs means: compiles clean, every branch tested, no silent failures.'

A reusable one-shot formula, 523 characters: role + strict typing up
front, a five-step build order (spec, file map, contracts, rules, output),
placeholders `[APP]` and `[STACK]` so it adapts to any project, and a
verification loop — compiles clean, every branch tested, no silent
failures — before the app may be called shipped.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the entry to
`/output/entry.txt`. The gate requires 1–1000 UTF-8 characters, not only
white space.

```sh
node main.ts
```
