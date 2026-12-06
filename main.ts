// Indonesia in One Line — deterministic single-line entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// a single non-blank line, with no trailing newline inflating the count.
// Determinism: no input, no network, no clock, and no randomness;
// the same fixed line is written on every run.
// Vivid and persuasive angle: one concrete dawn scene a reader can
// stand inside — mist lifting off Bromo's sea of sand, volcanoes
// turning gold, warm sate afterwards — ending on a bold claim that
// makes the trip feel urgent and worth booking now.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Wake before dawn on Mount Bromo, watch mist lift off a sea of sand as the sun turns the volcanoes gold, then eat warm sate in Yogyakarta — Indonesia will ruin every other sunrise for you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
