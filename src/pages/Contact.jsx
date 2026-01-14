import { profile } from "../data/portfolio";

export default function Contact() {
  const { links } = profile;

  return (
    <section className="container">
      <h1 style={{ fontSize: 28, marginBottom: 18 }}>Contact</h1>

      <div className="project-card">
        <p style={{ opacity: 0.92 }}>
          Tu peux me contacter via LinkedIn, GitHub ou email.
        </p>

        <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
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
      </div>
    </section>
  );
}
