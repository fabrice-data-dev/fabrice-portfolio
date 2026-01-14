import { skills } from "../data/portfolio";

function SkillBlock({ title, items }) {
  return (
    <div className="project-card">
      <div className="project-title">{title}</div>
      <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 10 }}>
        {items.map((s) => (
          <span key={s} style={pillStyle}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

const pillStyle = {
  padding: "6px 10px",
  borderRadius: 999,
  border: "1px solid rgba(229,231,235,0.18)",
  background: "rgba(255,255,255,0.03)",
  fontSize: 13,
  opacity: 0.95,
};

export default function Skills() {
  return (
    <section className="container">
      <h1 style={{ fontSize: 28, marginBottom: 18 }}>Compétences</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        <SkillBlock title="Langages" items={skills.languages} />
        <SkillBlock title="Frameworks & Outils" items={skills.frameworksTools} />
        <SkillBlock title="Concepts" items={skills.concepts} />
      </div>
    </section>
  );
}
