
function Navbar({ logo, logoHighlight, links }) {
  return (
    <nav className="navbar">

      <h2>
        {logo}
        <span>{logoHighlight}</span>
      </h2>

      <div className="nav-links">
        {links.map((link, index) => (
          <span key={index}>
            {link}
          </span>
        ))}
      </div>

    </nav>
  );
}

export default Navbar;
