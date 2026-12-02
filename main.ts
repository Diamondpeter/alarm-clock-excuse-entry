// The Alarm Clock's Funniest Excuse — make.fun entry
// The entry is one line spoken by the alarm clock itself: the clock's own
// excuse for failing to wake its owner. The gate is 1-100 UTF-8 characters
// in /output/entry.txt, a single line, not only whitespace.
//
// Candidates drafted against the judge's brief (how hard the joke lands,
// how much it sounds like a clock with a personality of its own, whether
// the punch survives being so short):
//  1. "I rang at 7. You snoozed me nine times, then told the world I never
//     rang. I have receipts."                                    (90 chars)
//  2. "I rang. You slapped me, rolled over, and dreamed I was a fire
//     alarm. I quit."                                            (76 chars)
//  3. "I screamed for ten minutes. You called it background noise and
//     went back to sleep. Rude."                                 (88 chars)
//  4. "I did my job. You negotiated with the snooze button like it was a
//     hostage situation."                                         (84 chars)
//  5. "Blame the snooze button. I rang on time - your thumb is the one
//     with commitment issues."                                   (87 chars)
//  6. "I woke up at 6:59. You woke up at noon. Somehow I am the
//     unreliable one here."                                       (77 chars)
//  7. "I buzzed, I beeped, I begged. You used me as a pillow. Check your
//     priorities, not my battery."                                (93 chars)
//  8. "I rang so hard my battery died. You slept through my death. I
//     expect a eulogy."                                           (78 chars)
//  9. "You set me for 7, snoozed till 9, and now I am the villain? I
//     rang. You chose the dream."                                 (88 chars)
// 10. "I gave you nine warnings. Nine. At some point this stops being my
//     job and starts being a hobby."                              (95 chars)
// 11. "My only job was one beep at 7. I did it. You hit me and called it
//     self-care."                                                 (76 chars)
// 12. "My alarm went off. Your hand hit snooze before your brain even
//     woke up. That is on you."                                   (87 chars)
//
// Winner, pairwise on the judge's brief: candidate 1. The blame reversal
// is the joke (the clock did ring; the owner snoozed it nine times and
// then denied it ever rang), "I have receipts" is the punch a clock
// would actually have — its own ring log — and the three-beat shape
// (rang / snoozed / receipts) keeps the punch inside the cap. The
// runners-up lean on a single gag ("I quit", "I expect a eulogy") with
// no second beat; candidate 1 has a setup, an escalation and a closer.
// The program is deterministic: same line on every run, no randomness,
// no network, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I rang at 7. You snoozed me nine times, then told the world I never rang. I have receipts.";

const OUT = "/output/entry.txt";

// Gate guard: one line, 1-100 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 100) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-100`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
console.log(ENTRY);
