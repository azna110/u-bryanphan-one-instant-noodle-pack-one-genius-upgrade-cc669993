// One Instant Noodle Pack, One Genius Upgrade.
// Writes a single plain-text sentence (<=180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Drop a jammy soft-boiled egg into the steaming bowl and watch its golden yolk melt into the broth, turning a 50-cent packet into silky ramen-shop luxury.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
