import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <div className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <div className="links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live Demo</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}