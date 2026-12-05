import * as fs from "node:fs";

// The excuse you blurt out after wiping production.
// The joke turns on a misread confirmation: the deploy prompt asks
// "Are you sure?" and the developer, mid-thought about lunch,
// answers yes — then the users table replies with its own verdict,
// "0 rows." Concrete dev texture throughout (deploy prompt, users
// table, row count), a real first-second blurt in a spoken voice,
// and the punchline lands on a quoted artifact: the table's reply.
const text =
  "It asked “Are you sure?” — I thought it meant lunch. I typed yes. The users table replied: “0 rows.”";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 100 characters, in the winners' 95-137 band.
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

// Verify the written file, not just the string: the line must be
// exactly the 100-character text above, so a stray edit or an
// encoding slip fails loudly instead of shipping a different line.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== text || [...written].length !== 100) {
  throw new Error("entry.txt does not hold the exact 100-character line");
}
