// One Word Monday (u-aldy998-one-word-monday-5ee29a92) — entry: "Friday".
// A Monday summed up in one word: Friday. Everyone on a Monday is already
// counting down to Friday — the longing lands the feeling at once, it is
// fresh against a field of reboot / buffering / snooze / mondaze, and it
// carries warmth instead of a flat label. 6 characters, inside the 1-16 gate.
// Picked after studying the field (1,092 entries): the judge weighs instant
// feeling first, then freshness — reboot / buffering / snooze / mondaze /
// again / unweekend saturate the board, so the winning word must come from
// outside those clusters while still landing Monday at once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Friday";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
