import { useEffect, useState } from "react";
import { gqlClient } from "../../graphql/client";
import { LEADERBOARD_QUERY } from "../../graphql/queries";
import type { LeaderboardEntry } from "../../types/game";

export function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    gqlClient
      .request<{ leaderboard: LeaderboardEntry[] }>(LEADERBOARD_QUERY, { limit: 10 })
      .then((data) => setEntries(data.leaderboard))
      .catch(() => setError("Couldn't load the leaderboard."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="hint-text">Loading leaderboard...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (entries.length === 0) return <p className="hint-text">No scores yet. Be the first!</p>;

  return (
    <table className="leaderboard-table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Player</th>
          <th>Best Time</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((row) => (
          <tr key={row.username}>
            <td>{row.rank}</td>
            <td>{row.username}</td>
            <td>{(row.bestTimeMs / 1000).toFixed(2)}s</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
