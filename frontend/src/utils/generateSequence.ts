const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// 20 random uppercase letters. Duplicates are allowed on purpose —
// the spec asks for "20 randomly generated alphabets", not 20 unique ones.
export function generateSequence(length = 20): string[] {
  const sequence: string[] = [];
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * ALPHABET.length);
    sequence.push(ALPHABET[index]);
  }
  return sequence;
}
