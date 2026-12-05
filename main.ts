// Nightshift tagline entry — writes one tagline to /output/entry.txt.
// Deterministic: same line every run, no network, no randomness, no clock.
// SPDX-License-Identifier: MIT
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 payments on-chain, then publishes honest numbers and corrections.";

const outDir = "/output";

// Create /output if missing. Never remove the directory itself: the
// grader mounts it as a volume, and removing a mount point fails EBUSY.
mkdirSync(outDir, { recursive: true });

// Clear any previous contents one entry at a time, leaving the dir intact.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), TAGLINE, "utf8");
// No trailing newline: the gate counts every character (1-100), so the
// file holds exactly the 93-character tagline and nothing else.
