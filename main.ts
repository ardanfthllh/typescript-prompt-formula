// One-Shot TypeScript Prompt Formula — make.fun Mini entry.
//
// Writes the reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
// Node 22, stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ONE-SHOT TS APP PROMPT: 'Build [APP] in TypeScript (strict, no any). " +
  "Stack: [STACK]. 1) Spec first: list features, data models, edge cases. " +
  "2) File map: name every file + its single job. " +
  "3) Contracts: exact types, function signatures, error handling. " +
  "4) Rules: no placeholder code, no TODOs, validate all inputs, " +
  "tests for happy + sad paths. " +
  "5) Output: full code per file, then run checklist. " +
  "If unsure, choose the boring, typed option and say why. " +
  "Zero bugs means: compiles clean, every branch tested, no silent failures.'";

// The competition gate requires 1-1000 UTF-8 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
