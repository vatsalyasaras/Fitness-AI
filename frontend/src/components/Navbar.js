import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h2 className="logo">Fitness AI</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        {token && <Link to="/dashboard">Dashboard</Link>}
        {token && <Link to="/progress">Progress</Link>}
        {token && <Link to="/chat">AI Chat</Link>}

        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button className="btn logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}