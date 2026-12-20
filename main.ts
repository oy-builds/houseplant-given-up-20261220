import * as fs from "node:fs";

// Final: the plastic fern gets watered first, the real plant gets the
// apology second, and the lean toward the window is over for good.
const line =
  "You water the plastic fern first and apologize to me second, so I've stopped leaning toward the light; you've chosen the one that can't die.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
