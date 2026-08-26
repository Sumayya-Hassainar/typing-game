import { z } from "zod";

// The game always plays exactly 20 characters, so correctCount must equal 20
// for a submission to be accepted as "completed". This is enforced server-side
// so a modified client can't fake a win.
export const saveGameResultSchema = z.object({
  rawTimeMs: z.number().int().min(0).max(10 * 60 * 1000), // sanity cap: 10 minutes
  penaltyMs: z.number().int().min(0),
  correctCount: z.number().int().min(0).max(20),
  wrongAttempts: z.number().int().min(0).max(1000),
}).refine((data) => data.correctCount === 20, {
  message: "Game result rejected: correctCount must equal 20 to be a completed game",
  path: ["correctCount"],
}).refine((data) => data.penaltyMs === data.wrongAttempts * 500, {
  message: "Game result rejected: penaltyMs does not match wrongAttempts * 500ms",
  path: ["penaltyMs"],
});

export type SaveGameResultInput = z.infer<typeof saveGameResultSchema>;
