export default function Navbar() {
  const links = ["about", "skills", "projects", "contact"];
  return (
    <nav className="navbar">
      <a href="#home" className="logo">RV</a>
      <ul>
        {links.map((l) => (
          <li key={l}><a href={`#${l}`}>{l}</a></li>
        ))}
      </ul>
    </nav>
  );
}