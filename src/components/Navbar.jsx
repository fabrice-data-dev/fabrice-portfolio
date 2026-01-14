import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header style={headerStyle}>
      <nav style={navStyle}>
        <NavLink to="/" style={linkStyle}>
          Accueil
        </NavLink>
        <NavLink to="/projects" style={linkStyle}>
          Projets
        </NavLink>
        <NavLink to="/skills" style={linkStyle}>
          Compétences
        </NavLink>
        <NavLink to="/about" style={linkStyle}>
          À propos
        </NavLink>
        <NavLink to="/contact" style={linkStyle}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

const headerStyle = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  backdropFilter: "blur(10px)",
  background: "rgba(15, 23, 42, 0.7)",
  borderBottom: "1px solid rgba(229,231,235,0.12)",
};

const navStyle = {
  maxWidth: 980,
  margin: "0 auto",
  padding: "14px 20px",
  display: "flex",
  gap: 14,
  flexWrap: "wrap",
};

const linkStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "white" : "rgba(229,231,235,0.85)",
  border: "1px solid rgba(229,231,235,0.16)",
  padding: "8px 12px",
  borderRadius: 12,
  background: isActive ? "rgba(37,99,235,0.22)" : "transparent",
});
