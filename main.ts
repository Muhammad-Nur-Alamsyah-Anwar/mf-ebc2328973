import { mkdirSync, writeFileSync } from "node:fs";

const MAX_ENTRY_BYTES = 280;

const steps = [
  "1. Take the pot off the heat, lid off, and don't stir or scrape the bottom.",
  "2. Scoop the top rice with a spoon, stopping 2 cm above the scorched crust, into a wide bowl.",
  "3. Spread it on a plate, fan the steam away, and pick out any charred bits.",
];

function writeEntry(lines: string[]): void {
  const text = lines.join("\n");
  if (Buffer.byteLength(text, "utf8") > MAX_ENTRY_BYTES) {
    throw new Error(`entry over ${MAX_ENTRY_BYTES} bytes`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
}

writeEntry(steps);
