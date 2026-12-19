import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>{profile.about}</p>
    </section>
  );
}