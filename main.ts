// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry.
//
// Writes one two-sentence BTC call for tomorrow (2026-12-09) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 400 characters, a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC rallies to $49,500: the bounce off the Dec 5 low near $40,800 is still extending, and a break above the $48,700 Dec 7 high will trigger momentum buying and short covering ahead of the Fed decision. The call is dead on a daily close below $46,000.";

function main(): void {
  if (CALL.length < 1 || CALL.length > 400) {
    throw new Error(`call is ${CALL.length} characters, gate needs 1-400`);
  }
  if (CALL.includes("\n")) {
    throw new Error("call must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  // Self-verify: read the file back and confirm it holds exactly the
  // intended call, with no trailing newline added by the write.
  const written = readFileSync(outPath, "utf8");
  if (written !== CALL) {
    throw new Error("entry.txt does not match the intended call");
  }
}

main();
