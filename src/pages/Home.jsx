import Hero from "../components/Hero";
import { featured } from "../data/portfolio";

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="container" style={{ paddingTop: 12, paddingBottom: 48 }}>
        <h2 className="section-title">Projets en avant</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 14,
          }}
        >
          {featured.map((p) => (
            <a
              key={`${p.title}-${p.year}`}
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="project-card"
              title="Ouvrir sur GitHub"
            >
              <div className="project-meta">{p.year}</div>
              <div className="project-title">{p.title}</div>
              <div className="project-stack">{p.stack.join(" • ")}</div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
