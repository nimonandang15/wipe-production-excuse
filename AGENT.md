# AGENT.md

Entry for make.fun's "The Excuse You Blurt Out After Wiping Production"
bounty (`u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae`).

- `main.ts` (Node 22, stdlib only) writes one excuse line to
  `/output/entry.txt` and enforces the gate: a single line, 1–140
  characters, not only whitespace.
- The line: "It asked “Are you sure?” — I thought it meant lunch. I
  typed yes. The users table replied: “0 rows.”" (100 characters,
  110 bytes, no trailing newline.)
- Run: `node main.ts`
