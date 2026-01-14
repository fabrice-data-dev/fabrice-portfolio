import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="container">
      <h1 style={{ fontSize: 28, marginBottom: 18 }}>Projets</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        {projects.map((p) => (
          <a
            key={`${p.title}-${p.year}`}
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="project-card"
          >
            <div className="project-meta">{p.year}</div>
            <div className="project-title">{p.title}</div>
            <p style={{ margin: "6px 0 10px", opacity: 0.9, fontSize: 14 }}>
              {p.description}
            </p>
            <div className="project-stack">{p.stack.join(" • ")}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
