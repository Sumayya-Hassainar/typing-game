import { useAuthContext } from "../context/AuthContext";

// Thin re-export so components import from `hooks/` consistently.
export function useAuth() {
  return useAuthContext();
}
