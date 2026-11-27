// Entry for make.fun's "The Moon Finally Answers Back" bounty: one
// line, 1 to 240 characters, in the voice of the Moon replying at last
// to the wishes, the howls and the late-night promises of everyone
// staring up at it. It has to be funny, sound like the Moon, and land
// as a comeback in one read. Candidates:
//   1. "You wished on me for a sign. Here it is: I am a rock. Stop
//      asking rocks for life advice." — the "I am a rock" line is a
//      familiar shape; the joke lands on the rock, not on the Moon
//      answering.
//   2. "Four billion years of listening to your wishes, and not one of
//      you has ever wished for me to get a night off." — a fresh turn
//      ("a night off"), but it is a complaint, not a comeback to a
//      specific wish.
//   3. "I heard every wish. I granted the tides. You're welcome. The
//      rest is on you." — punchy, but "You're welcome" is generic and
//      the tides are the single most obvious Moon fact.
//   4. "Stop howling at me. I am not your therapist, I am a mirror
//      with a crater problem." — vivid (craters), but "not your
//      therapist" is a well-worn shape.
// The line below wins: it answers the late-night promises directly —
// the promise was "show me a sign and I'll change" — and the Moon's
// literal nightly appearance is the proof it kept its side of the
// bargain. "Your move." is a clean comeback ending, and only the Moon
// could say it.
// Revision after running: verified the program prints exactly one line
// of 92 characters, so the revision instead sharpened this comment to
// name exactly why the sign line beats the "night off" complaint (no
// comeback) and the "I am a rock" line (a familiar shape).
// Running the program prints that one line, and nothing else.

/** The Moon's answer, one line (92 characters). */
const line: string = "You promised you'd change if I showed you a sign. I showed up every single night. Your move.";

// Round-2 revision (27 Nov 2026): the brief demands one line of 1-240
// characters, so check that before printing instead of trusting the
// literal — a guard the first version lacked.
if (line.length < 1 || line.length > 240 || line.includes("\n")) {
  throw new Error(
    `line is ${line.length} characters, outside the 1-240 range or not a single line`,
  );
}

console.log(line);
