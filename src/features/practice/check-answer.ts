import type { Exercise } from "./exercises";

export interface MarkedChar {
  char: string;
  /** False when the character is wrong, missing or out of place. */
  ok: boolean;
}

export interface Result {
  correct: boolean;
  typed: MarkedChar[];
  expected: MarkedChar[];
}

/** Spaces and punctuation never count as mistakes. */
const isSignificant = (char: string) => /[\p{L}\p{N}]/u.test(char);
const significant = (text: string) => Array.from(text).filter(isSignificant);

/** 他, 她 and 它 cannot be told apart by ear. */
const bySound = (chars: string[]) => chars.map((char) => (/[她它]/.test(char) ? "他" : char));

/** Marks which characters of both texts belong to their longest common subsequence. */
function diff(typed: string[], expected: string[]) {
  const lengths = Array.from({ length: typed.length + 1 }, () =>
    Array.from({ length: expected.length + 1 }, () => 0),
  );
  for (let i = typed.length - 1; i >= 0; i--) {
    for (let j = expected.length - 1; j >= 0; j--) {
      lengths[i][j] =
        typed[i] === expected[j]
          ? lengths[i + 1][j + 1] + 1
          : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }

  const typedOk = typed.map(() => false);
  const expectedOk = expected.map(() => false);
  let i = 0;
  let j = 0;
  while (i < typed.length && j < expected.length) {
    if (typed[i] === expected[j]) {
      typedOk[i++] = true;
      expectedOk[j++] = true;
    } else if (lengths[i + 1][j] >= lengths[i][j + 1]) i++;
    else j++;
  }
  return { typedOk, expectedOk, matches: lengths[0][0] };
}

function mark(text: string, oks: boolean[]): MarkedChar[] {
  let next = 0;
  return Array.from(text).map((char) => ({ char, ok: isSignificant(char) ? oks[next++] : true }));
}

/** Compares against every accepted answer and explains the closest one. */
export function checkAnswer(typedText: string, exercise: Exercise): Result {
  const normalize = exercise.dictation ? bySound : (chars: string[]) => chars;
  const typed = normalize(significant(typedText));
  const candidates = [exercise.answer, ...exercise.alternatives].map((text) => {
    const expected = normalize(significant(text));
    const result = diff(typed, expected);
    return { text, ...result, mistakes: typed.length + expected.length - 2 * result.matches };
  });
  const best = candidates.reduce((a, b) => (b.mistakes < a.mistakes ? b : a));
  return {
    correct: best.mistakes === 0,
    typed: mark(typedText.trim(), best.typedOk),
    expected: mark(best.text, best.expectedOk),
  };
}
