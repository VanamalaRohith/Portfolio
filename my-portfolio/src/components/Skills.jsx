import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <h2>Skills</h2>
      <div className="grid">
        {Object.entries(skills).map(([group, items]) => (
          <div className="card" key={group}>
            <h3>{group}</h3>
            <div className="tags">
              {items.map((s) => <span className="tag" key={s}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}