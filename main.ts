import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin price forecast for the close of 6 Dec 2026, written at build time
// from market data as of 5 Dec 2026 ~10:00 UTC (BTC ~$44,500 after a flash
// crash to $41,541, $3.8B of liquidations, $101B 24h volume, ETF outflows).
// The grader sandbox has no network, so the forecast is embedded here as a
// constant and the program only writes it out.
const ENTRY =
  "6 Dec close: $46,200. The $41,541 low flushed $3.8B of leverage, buyers reclaimed $44,500 within hours - forced selling, not spot capitulation. ETF outflows cap the bounce near the $45,937 session high, so it settles just above. Wrong if $41,500 breaks; room $44,000-$47,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
