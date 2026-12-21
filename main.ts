// One Packet, One Genius Upgrade.
// Node 22, standard library only: writes the entry line to
// MAKEFUN_OUTPUT_DIR (default /output) as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Temper one egg yolk with hot broth, stir it back in off the heat, and thin salty soup becomes a silky golden sauce clinging to every noodle, carbonara-style.";

// The single upgrade: one egg yolk, tempered so it emulsifies
// instead of scrambling. It is cheap, already in most fridges,
// and it changes the dish's whole texture — watery broth that
// pools under the noodles becomes a glossy sauce that coats
// them, which is exactly the gap between a packet and a plate
// a restaurant would serve.
//
// Gate validation: fail loudly rather than submit a line the
// competition would reject — at most 180 characters, a single
// line with no stray carriage return or padding, one sentence.
if (
  line.length < 1 ||
  line.length > 180 ||
  line.includes("\n") ||
  line.includes("\r") ||
  line !== line.trim()
) {
  throw new Error(
    `entry must be 1-180 characters on one line, got ${line.length} characters`,
  );
}
if (!/[.!?]$/.test(line) || /[.!?]\s/.test(line)) {
  throw new Error("entry must be a single sentence");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
