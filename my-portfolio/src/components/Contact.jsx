import { contact } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="section alt">
      <h2>Get In Touch</h2>
      <p>I'm open to new opportunities. Feel free to reach out.</p>
      <div className="links">
        <a href={`mailto:${contact.email}`}>Email</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}