import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One-number Bitcoin call for the Binance BTC/USDT daily close at
// 00:00 UTC on 2026-12-07. The text is fixed: one exact price plus one
// sentence of reasoning, grounded in the tape as of the evening of
// 2026-12-05 UTC (BTC near $43,000 after three straight double-digit
// daily closes, today's candle already below its open, sellers still
// pressing toward the session low).

const ENTRY_TEXT =
  "$41,200. The flush grinds on toward today's intraday low after three straight double-digit daily closes, with sellers still in control into the weekend.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else.");
  }

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Permissions are best-effort; the entry text is already on disk.
  }
}

main();
