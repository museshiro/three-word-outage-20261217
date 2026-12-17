// Three-word production outage alert, with the reason in parentheses.
// The alert itself is exactly three words before the opening bracket:
// the calmest possible lie, told while everything else is down.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "All Systems Operational (the status page is the only system still up)";

const target = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  // Fallback for local runs where /output is not writable.
  try {
    mkdirSync("./output", { recursive: true });
    writeFileSync("./output/entry.txt", entry + "\n", "utf8");
  } catch {
    // Nothing else sensible to do; the alert has already been composed.
  }
}

process.exit(0);
