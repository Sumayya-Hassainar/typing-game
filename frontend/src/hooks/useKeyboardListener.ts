import { useEffect } from "react";

// Captures raw keydown events for the game. Kept separate from useTypingGame
// so the "how do we listen to the keyboard" concern is independent from
// "what do we do with a keypress" — makes both easier to test/reason about.
export function useKeyboardListener(
  active: boolean,
  onKeyPress: (key: string) => void
) {
  useEffect(() => {
    if (!active) return;

    function handleKeyDown(e: KeyboardEvent) {
      // Ignore modifier/navigation keys — only single printable letters count.
      if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        onKeyPress(e.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, onKeyPress]);
}
