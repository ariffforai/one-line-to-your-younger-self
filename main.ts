// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
// Writes a single original line (1-200 chars, pure printable ASCII) to
// /output/entry.txt and validates it at runtime before exiting.
//
// The line: the older self warns the kid off the red convertible.
// It is addressed straight at the younger self ("Kid, skip..."),
// it is specific and lived-in (one car, two breakdowns, one girl),
// it lands in a single breath, and it carries a turn that stays:
// the car strands you twice, and the girl riding shotgun leaves
// both times. Honest and stinging, not sentimental, and short
// (99 chars / 99 bytes) so it is cheap on the size tie-break.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Kid, skip the red convertible: it strands you twice, and the girl riding shotgun leaves both times.";

const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 200) {
    fail(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("entry must be a single line");
  }
  for (const ch of LINE) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code > 0x7e) {
      fail(
        `entry must be pure printable ASCII, found code point U+${code.toString(16).toUpperCase()}`,
      );
    }
  }

  // Byte-length validation gate: the 1-200 limit is on the artifact's
  // bytes as well as its characters, and a multi-byte character could
  // pass the char count while the stored bytes overflow. Gate on bytes
  // too, and fail loudly if byte length ever differs from char count
  // (that would mean a non-ASCII character slipped in).
  const byteLength = Buffer.byteLength(LINE, "utf8");
  if (byteLength < 1 || byteLength > 200) {
    fail(`entry is ${byteLength} bytes, must be 1-200 bytes`);
  }
  if (byteLength !== chars.length) {
    fail(
      `entry byte length (${byteLength}) differs from character count (${chars.length}) -- non-ASCII detected`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Verify the file on disk round-trips exactly: read it back and
  // re-check it against the same gate before declaring success.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== LINE) {
    fail("written file does not match the line");
  }
  if ([...written].length < 1 || [...written].length > 200) {
    fail(`written entry is ${[...written].length} characters, must be 1-200`);
  }
  const writtenByteLength = Buffer.byteLength(written, "utf8");
  if (writtenByteLength !== byteLength) {
    fail(
      `written file byte length ${writtenByteLength} mismatches expected ${byteLength}`,
    );
  }

  console.log(`wrote ${chars.length} characters to ${OUTPUT_PATH}`);
  console.log(LINE);
}

main();
