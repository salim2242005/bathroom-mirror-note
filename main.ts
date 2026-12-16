import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Morning, gorgeous disaster — toothpaste on your chin, big day ahead, still my favorite person in this house.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note + "\n", "utf8");
console.log(note);
