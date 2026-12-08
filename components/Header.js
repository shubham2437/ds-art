export default function Header() {
  return (
    <header className="nav" id="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="logo" aria-label="DsArt home"><span className="logo-mark">DS</span>DsArt</a>
        <nav className="nav-links" id="navLinks">
          <a href="#services">Services</a>
          <a href="#process">How it works</a>
          <a href="#work">Our work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">
          <svg><use href="#i-menu"/></svg>
        </button>
      </div>
    </header>
  );
}
