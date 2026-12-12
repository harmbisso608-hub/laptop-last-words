import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Thing Your Laptop Said Before Dying. One percent
// battery, flickering screen, 120 characters to settle its affairs: a
// message for the charger, orders for the tabs, one request on memory.
const lastWords =
  "Tell my charger I loved her, close my 47 tabs, and remember me not by the fan scream, but by the Wi-Fi we shared.";

const MAX_CHARS = 120;
const count = [...lastWords].length;
if (count < 1 || count > MAX_CHARS) {
  throw new Error(`last words run ${count} characters, gate allows 1-${MAX_CHARS}`);
}
if (lastWords.includes("\n")) {
  throw new Error("dying laptops get one line, not a speech");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");

if (readFileSync("/output/entry.txt", "utf8") !== lastWords) {
  throw new Error("the words on disk are not the laptop's last words");
}

console.log(`${lastWords} (${count}/${MAX_CHARS} characters)`);
