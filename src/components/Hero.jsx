import { profile } from "../data/portfolio";

export default function Hero() {
  const { name, tagline, location, links } = profile;

  return (
    <section className="container" style={{ paddingBottom: 18 }}>
      <p style={{ color: "var(--muted)" }}>{location}</p>
      <h1 style={{ fontSize: 40, margin: "10px 0 8px" }}>{name}</h1>
      <p style={{ fontSize: 18, color: "var(--text)" }}>{tagline}</p>

      <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a className="btn-link" href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="btn-link" href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn-link" href={`mailto:${links.email}`}>
          Email
        </a>
      </div>
    </section>
  );
}
