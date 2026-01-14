import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <div style={innerStyle}>
        <span style={{ opacity: 0.85 }}>
          © {year} {profile.name}
        </span>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a className="btn-link" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn-link" href={`mailto:${profile.links.email}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

const footerStyle = {
  marginTop: 40,
  padding: "28px 0",
  borderTop: "1px solid rgba(229,231,235,0.12)",
  background: "rgba(15, 23, 42, 0.6)",
};

const innerStyle = {
  maxWidth: 980,
  margin: "0 auto",
  padding: "0 20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
};
