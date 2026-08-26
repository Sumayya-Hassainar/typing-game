interface LetterDisplayProps {
  letter: string | undefined;
}

export function LetterDisplay({ letter }: LetterDisplayProps) {
  return (
    <div className="letter-display" aria-live="polite">
      {letter ?? "-"}
    </div>
  );
}
