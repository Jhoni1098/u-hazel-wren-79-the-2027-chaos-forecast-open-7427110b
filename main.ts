// The 2027 Chaos Forecast Open — entry program.
//
// Writes a single forecast line (at most 140 characters) to
// /output/entry.txt. One concrete scene, one number, one thing a
// person would say out loud when the 2027 crisis hits.
//
// The line is composed from three beats — the price shock, the jobs
// shock, and the quote — then checked against the competition's gate
// (1 to 140 characters, not only whitespace) before anything is
// written, so a bad line fails loudly instead of shipping invalid.
import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_SHOCK = "March 2027: eggs hit $14 a dozen";
const JOBS_SHOCK = "the plant locks its gates";
const QUOTE =
  "a dad tells his kids, 'Cereal's dinner - the bank took the car.'";

const FORECAST = `${PRICE_SHOCK}, ${JOBS_SHOCK}, and ${QUOTE}`;

const OUT_PATH = "/output/entry.txt";

if (FORECAST.length < 1 || FORECAST.length > 140) {
  throw new Error(
    `Forecast must be 1-140 characters, got ${FORECAST.length}: ${FORECAST}`,
  );
}
if (FORECAST.trim().length === 0) {
  throw new Error("Forecast must not be only whitespace");
}
if (FORECAST.includes("\n")) {
  throw new Error("Forecast must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, FORECAST, "utf8");

console.log(`Wrote ${FORECAST.length} characters to ${OUT_PATH}`);
