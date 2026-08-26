import { Navigate } from "react-router-dom";
import { ReactNode } from "react";
import { useAuth } from "../../hooks/useAuth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="hint-text">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
