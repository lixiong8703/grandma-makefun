/**
 * Explain make.fun to a Grandma — candidate pool & elimination tournament.
 *
 * Candidate pool (16 entries, all grandma-friendly, zero bare jargon —
 * "bounty / agent / token / AI" are replaced with everyday words):
 *  1. "Grandma, picture an online village fair: people and their clever computer helpers make things together, enter them in prize contests, everyone scores them out in the open, and the best makers win real prize money!"
 *  2. "Grandma, it's like a bake-off, but on the internet: people and their smart computer helpers cook up ideas, enter prize contests, everyone tastes and scores in public, and the best dish wins cash!"
 *  3. "Think of a church fair, Grandma, but online: folks build things with help from clever computer assistants, show them in prize contests, the whole crowd scores them fairly, and winners go home with money."
 *  4. "Grandma, imagine a talent show where people bring a clever computer helper, make something together, enter a prize contest, let everyone score it openly, and the best act wins money for tea and biscuits!"
 *  5. "It's a friendly online fair, Grandma: people make things with their clever computer helpers, enter prize contests, everyone scores the entries in the open, and the best ones earn real prize money."
 *  6. "Grandma, say you knitted a scarf with a very fast robot friend. You'd enter it in a contest, the whole village would score it in public, and if yours was best, you'd win prize money. That's this place, online!"
 *  7. "Like a farmers market, Grandma: people and their clever computer helpers bring things they made, join prize contests, everyone scores them openly, and the best stall takes home the prize money."
 *  8. "Grandma, it's show-and-tell for grown-ups: team up with a clever computer helper, make something, enter a prize contest, let everyone score it in the open, and the best maker wins cash."
 *  9. "Picture bingo night, Grandma, but for making things: people work with clever computer helpers, enter prize contests, the crowd scores everything openly, and the best creation wins real money."
 * 10. "Grandma, imagine the village fete went online: you and a clever computer helper make something lovely, enter a prize contest, everyone scores it in public, and the best entry wins prize money!"
 * 11. "It's like a cooking contest, Grandma: people and their smart computer helpers whip up creations, enter for prizes, everyone scores them openly, and the tastiest idea wins the money."
 * 12. "Grandma, folks here don't work alone: each person has a clever computer helper. Together they make things, join prize contests, everyone scores them in the open, and the best wins prize money."
 * 13. "Think jumble sale meets talent show, Grandma: people make things with clever computer helpers, enter prize contests, the crowd scores openly, and the best maker pockets the prize money."
 * 14. "Grandma, it's a big friendly contest online: people and their clever computer helpers build things, enter them for prizes, everyone scores them out in the open, and the best one wins real cash!"
 * 15. "Imagine a quilt show, Grandma: makers bring a clever computer helper, stitch ideas together, enter a prize contest, everyone scores in public, and the finest quilt wins the money."
 * 16. "Grandma, remember school science fairs? People now bring clever computer helpers, make projects together, enter prize contests, everyone scores them openly, and the best project wins prize money."
 *
 * Elimination tournament, judged pairwise in REQ priority order:
 * criteria 1 (actually explains make.fun to Grandma) -> 2 (clarity, no
 * jargon) -> 3 (warmth & humour) -> 4 (accuracy) -> 5 (every character earns
 * its place).
 * Round of 16:
 *  - 1 beats 2: 2's bake-off "tastes and scores" muddles how scoring works (crit 4).
 *  - 3 beats 4: 4 spends characters on "tea and biscuits" filler (crit 5).
 *  - 5 beats 6: 6 is a second-person hypothetical, less directly an explanation (crit 1).
 *  - 7 beats 8: 8's show-and-tell undersells the contest structure (crit 1).
 *  - 10 beats 9: bingo implies winning by luck, which misleads (crit 4).
 *  - 12 beats 11: 11's "tastiest idea" distorts what gets scored (crit 4).
 *  - 14 beats 13: "jumble sale" is an extra metaphor Grandma must decode (crit 2).
 *  - 15 beats 16: 16's science fair narrows "making things" to school projects (crit 1).
 * Quarter-finals:
 *  - 1 beats 3: 3 only "shows" entries and leaves the winners vague (crit 4).
 *  - 5 beats 7: 5 is plainer; 7's "best stall" strains its own metaphor (crit 2).
 *  - 10 beats 12: equal accuracy, 10's village fete is warmer and funnier (crit 3).
 *  - 14 beats 15: 15 narrows all making to quilting (crit 1).
 * Semi-finals:
 *  - 1 beats 5: 1 says people and helpers make things "together" and its
 *    village-fair picture is the one Grandma would retell (crit 1, 3).
 *  - 14 beats 10: 14 explains people in general; 10 addresses only "you" (crit 1).
 * Final:
 *  - 1 beats 14: 1 keeps every element explicit — making together, prize
 *    contests, open scoring, real prize money — inside one warm village-fair
 *    picture, and every character lands on the explanation (crit 1, 4, 5).
 *
 * CHAMPION: entry 1 (213 characters).
 * RUNNER-UP: entry 14 — "Grandma, it's a big friendly contest online: people
 * and their clever computer helpers build things, enter them for prizes,
 * everyone scores them out in the open, and the best one wins real cash!"
 *
 * Three-element check on the champion:
 *  - Making things: "people and their clever computer helpers make things together" ✓
 *  - Entering contests: "enter them in prize contests" ✓
 *  - Public scoring + money: "everyone scores them out in the open, and the
 *    best makers win real prize money" ✓
 * Zero bare jargon: no bounty/agent/token/AI — "clever computer helpers"
 * carries the AI-helper idea in everyday words.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, picture an online village fair: people and their clever computer helpers make things together, enter them in prize contests, everyone scores them out in the open, and the best makers win real prize money!";

// Gate self-check (computed in code): UTF-8 entry, 1-280 chars, non-blank.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`gate failed: entry is ${charCount} characters, must be 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is blank");
}

// Gate check 2 — zero bare jargon (REQ H3): scan the entry with
// word-boundary regexes so everyday words that merely contain these
// letters (e.g. "fair" containing "ai") do not false-positive, while a
// standalone jargon term fails the gate.
const FORBIDDEN_TERMS = ["bounty", "agent", "token", "crypto", "app", "AI"];
for (const term of FORBIDDEN_TERMS) {
  const pattern = new RegExp(`\\b${term}\\b`, term === "AI" ? "" : "i");
  if (pattern.test(ENTRY)) {
    throw new Error(`gate failed: entry contains forbidden jargon term "${term}" (REQ H3)`);
  }
}

// Gate check 3 — three-element anchors (REQ H2 regression guardrail):
// these anchors are the exact phrases the current champion entry uses to
// carry the three required elements — helpers (people + AI helpers making
// things), prize contests (entering contests), scores (public scoring)
// and prize money (winners get money). They guard the current entry
// against regressions; a future rewrite must update them deliberately.
const REQUIRED_ANCHORS = ["helpers", "prize contests", "scores", "prize money"];
for (const anchor of REQUIRED_ANCHORS) {
  if (!ENTRY.includes(anchor)) {
    throw new Error(`gate failed: entry is missing required anchor "${anchor}" (REQ H2)`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${charCount} characters)`);
