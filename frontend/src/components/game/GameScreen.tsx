import { useEffect, useRef, useState } from "react";
import { useTypingGame } from "../../hooks/useTypingGame";
import { LetterDisplay } from "./LetterDisplay";
import { Timer } from "./Timer";
import { ProgressBar } from "./ProgressBar";
import { ResultCard } from "./ResultCard";
import { useAuth } from "../../hooks/useAuth";
import { gqlClient } from "../../graphql/client";
import { SAVE_GAME_RESULT_MUTATION } from "../../graphql/mutations";
import { getLocalBestTime, setLocalBestTime } from "../../utils/localHighScore";
import type { GameResult } from "../../types/game";

export function GameScreen() {
  const game = useTypingGame();
  const { user } = useAuth();
  const [isNewBest, setIsNewBest] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  // Keep a hidden input focused during gameplay so mobile/virtual keyboards
  // and screen readers behave sanely, even though key handling itself
  // happens on window via useKeyboardListener.
  useEffect(() => {
    if (game.status === "playing") {
      hiddenInputRef.current?.focus();
    }
  }, [game.status]);

  useEffect(() => {
    if (game.status !== "finished") return;

    const previousBest = getLocalBestTime();
    const beatBest = previousBest === null || game.totalTimeMs < previousBest;
    setIsNewBest(beatBest);
    setLocalBestTime(game.totalTimeMs);

    if (user) {
      gqlClient
        .request<{ saveGameResult: GameResult }>(SAVE_GAME_RESULT_MUTATION, {
          input: {
            rawTimeMs: game.rawTimeMs,
            penaltyMs: game.penaltyMs,
            correctCount: game.currentIndex,
            wrongAttempts: game.wrongAttempts,
          },
        })
        .catch(() => setSaveError("Couldn't save this result to your account."));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.status]);

  const displayTimeMs =
    game.status === "finished" ? game.totalTimeMs : game.elapsedMs + game.penaltyMs;

  return (
    <div className="game-screen">
      <input
        ref={hiddenInputRef}
        className="sr-only-input"
        aria-hidden="true"
        tabIndex={-1}
      />

      {game.status === "idle" && (
        <div className="game-idle">
          <p>Type 20 random letters as fast as you can. Each mistake costs 0.5s.</p>
          <button className="btn-primary" onClick={game.start}>
            Start Game
          </button>
        </div>
      )}

      {game.status === "playing" && (
        <div className="game-playing">
          <Timer timeMs={displayTimeMs} />
          <LetterDisplay letter={game.sequence[game.currentIndex]} />
          <ProgressBar current={game.currentIndex} total={game.sequence.length} />
        </div>
      )}

      {game.status === "finished" && (
        <div className="game-finished">
          <ResultCard
            totalTimeMs={game.totalTimeMs}
            wrongAttempts={game.wrongAttempts}
            isNewBest={isNewBest}
            onRestart={game.restart}
          />
          {saveError && <p className="error-text">{saveError}</p>}
          {!user && (
            <p className="hint-text">Log in to save this result and rank on the leaderboard.</p>
          )}
        </div>
      )}
    </div>
  );
}
