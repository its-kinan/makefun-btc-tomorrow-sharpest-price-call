// SPDX-License-Identifier: MIT
// BTC Tomorrow: Sharpest Price Call Wins — writes tomorrow's BTC call to entry.txt.
// Deterministic: the call is a constant string; no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin takes $50,000 tomorrow: the December 6 shorts who faded the bounce with funding negative get squeezed out when price breaks the $48,767 December 7 high. Invalid on a daily close below $46,162.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
