import { about, profile } from "../data/portfolio";

export default function About() {
  return (
    <section className="container">
      <h1 style={{ fontSize: 28, marginBottom: 18 }}>À propos</h1>

      <div className="project-card">
        <div className="project-title">{profile.name}</div>
        <p style={{ marginTop: 10, opacity: 0.92 }}>{about.headline}</p>

        <ul style={{ marginTop: 12, paddingLeft: 18 }}>
          {about.bullets.map((b) => (
            <li key={b} style={{ margin: "8px 0", opacity: 0.95 }}>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
