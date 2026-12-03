import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — the microwave's own one-line excuse for
// stopping heating while the plate keeps turning. Deadpan and bureaucratic:
// name the broken part (the magnetron), give it a precise day, and let the
// still-spinning turntable's contract deliver the punchline.
const entry: string =
  "My magnetron retired on Tuesday, but my turntable's contract runs until Friday, so your soup gets a scenic tour instead of a warm-up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
