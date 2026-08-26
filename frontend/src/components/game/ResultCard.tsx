interface ResultCardProps {
  totalTimeMs: number;
  wrongAttempts: number;
  isNewBest: boolean;
  onRestart: () => void;
}

export function ResultCard({
  totalTimeMs,
  wrongAttempts,
  isNewBest,
  onRestart,
}: ResultCardProps) {
  return (
    <div className="result-card">
      <h2 className={isNewBest ? "result-success" : "result-failure"}>
        {isNewBest ? "Success!" : "Failure — Try Again"}
      </h2>
      <p className="result-time">Final score: {(totalTimeMs / 1000).toFixed(2)}s</p>
      <p className="result-wrong">Wrong attempts: {wrongAttempts}</p>
      <button className="btn-primary" onClick={onRestart}>
        Play Again
      </button>
    </div>
  );
}
