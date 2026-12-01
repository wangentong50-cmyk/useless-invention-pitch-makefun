// Useless Invention Pitch Tank — a one-line pitch for a gadget nobody needs.
// The gag: an umbrella hat that protects exactly one body part and floods the rest.
// The program writes the pitch to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Meet the Umbrella Hat 2.0: a hat that keeps your head dry while flooding the rest of you, now with a built-in drain for the rain it collects on purpose.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(pitch);
