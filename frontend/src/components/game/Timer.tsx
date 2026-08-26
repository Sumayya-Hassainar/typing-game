interface TimerProps {
  timeMs: number;
}

export function Timer({ timeMs }: TimerProps) {
  const seconds = (timeMs / 1000).toFixed(2);
  return <div className="timer">{seconds}s</div>;
}
