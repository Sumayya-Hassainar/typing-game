import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Typing Speed Game</Link>
      <div className="nav-links">
        <Link to="/">Play</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        {user ? (
          <>
            <span className="nav-username">{user.username}</span>
            <button className="btn-link" onClick={logout}>Log Out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log In</Link>
            <Link to="/register">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
