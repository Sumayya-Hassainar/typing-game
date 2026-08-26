import { useCallback, useEffect, useRef, useState } from "react";
import { generateSequence } from "../utils/generateSequence";
import { useKeyboardListener } from "./useKeyboardListener";
import type { GameStatus } from "../types/game";

const PENALTY_MS = 500;
const SEQUENCE_LENGTH = 20;

export interface TypingGameState {
  status: GameStatus;
  sequence: string[];
  currentIndex: number;
  elapsedMs: number;
  wrongAttempts: number;
  penaltyMs: number;
  rawTimeMs: number;
  totalTimeMs: number;
  start: () => void;
  restart: () => void;
}

export function useTypingGame(): TypingGameState {
  const [status, setStatus] = useState<GameStatus>("idle");
  const [sequence, setSequence] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [rawTimeMs, setRawTimeMs] = useState(0);

  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const penaltyMs = wrongAttempts * PENALTY_MS;
  const totalTimeMs = rawTimeMs + penaltyMs;

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    setSequence(generateSequence(SEQUENCE_LENGTH));
    setCurrentIndex(0);
    setWrongAttempts(0);
    setElapsedMs(0);
    setRawTimeMs(0);
    startTimeRef.current = Date.now();
    setStatus("playing");

    stopTimer();
    intervalRef.current = setInterval(() => {
      if (startTimeRef.current !== null) {
        setElapsedMs(Date.now() - startTimeRef.current);
      }
    }, 100);
  }, [stopTimer]);

  const restart = start;

  const handleKeyPress = useCallback(
    (key: string) => {
      if (status !== "playing") return;

      setSequence((seq) => {
        const target = seq[currentIndex];
        if (key === target) {
          const nextIndex = currentIndex + 1;
          setCurrentIndex(nextIndex);

          if (nextIndex === SEQUENCE_LENGTH) {
            // Game complete: freeze the raw time and stop the interval.
            const finalRaw = startTimeRef.current ? Date.now() - startTimeRef.current : 0;
            setRawTimeMs(finalRaw);
            setElapsedMs(finalRaw);
            setStatus("finished");
            stopTimer();
          }
        } else {
          setWrongAttempts((w) => w + 1);
        }
        return seq;
      });
    },
    [currentIndex, status, stopTimer]
  );

  useKeyboardListener(status === "playing", handleKeyPress);

  useEffect(() => stopTimer, [stopTimer]);

  return {
    status,
    sequence,
    currentIndex,
    elapsedMs,
    wrongAttempts,
    penaltyMs,
    rawTimeMs,
    totalTimeMs,
    start,
    restart,
  };
}
