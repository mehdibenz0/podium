import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ padding: "1rem", backgroundColor: "#0077ff", color: "white" }}>
        <nav>
          <Link to="/" style={{ marginRight: "1rem", color: "white" }}>Accueil</Link>
          <Link to="/competitions" style={{ color: "white" }}>Compétitions</Link>
        </nav>
      </header>

      <main style={{ flex: 1, padding: "1rem" }}>
        <Outlet />
      </main>

      <footer style={{ padding: "1rem", backgroundColor: "#eee", textAlign: "center" }}>
        © 2025 My Gym App
      </footer>
    </div>
  );
}
