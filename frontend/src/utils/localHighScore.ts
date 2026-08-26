const STORAGE_KEY = "typing-speed-game:best-time-ms";

// Local high score is a fast-path fallback for instant UI feedback.
// The backend's myBestScore query remains the source of truth once logged in.
export function getLocalBestTime(): number | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? Number(raw) : null;
}

export function setLocalBestTime(totalTimeMs: number): void {
  const current = getLocalBestTime();
  if (current === null || totalTimeMs < current) {
    localStorage.setItem(STORAGE_KEY, String(totalTimeMs));
  }
}
