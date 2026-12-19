import { profile } from "../data";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <p className="hero-hello">Hello, I'm</p>
      <h1>{profile.name}</h1>
      <h2>{profile.title}</h2>
      <p className="hero-about">{profile.about}</p>
      <a href="#projects" className="btn">View My Work</a>
    </section>
  );
}