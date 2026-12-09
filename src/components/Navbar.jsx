import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <a href="/" className="navbar-brand">
              <img
                src="/favicon.png"
                alt=""
                className="navbar-logo-image"
                style={{ width: "32px", height: "32px", marginRight: "8px" }}
              />
              Parveen Maan
            </a>
          </div>

          <div className="navbar-desktop">
            <div className="navbar-desktop-links">
              <NavLink href="/" text="Home" />
              <NavLink href="/projects" text="Projects" />
              <NavLink href="/resume" text="Resume" />
              <NavLink href="/contact" text="Contact" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="mobile-menu-button"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className={`hamburger-icon ${isOpen ? "open" : ""}`}>
              <span className="hamburger-line hamburger-line-top"><span /></span>
              <span className="hamburger-line hamburger-line-middle"><span /></span>
              <span className="hamburger-line hamburger-line-bottom"><span /></span>
            </span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? "open" : "closed"}`}>
        <div className="mobile-menu-content">
          <MobileNavLink href="/" text="Home" onClick={closeMenu} />
          <MobileNavLink href="/projects" text="Projects" onClick={closeMenu} />
          <MobileNavLink href="/resume" text="Resume" onClick={closeMenu} />
          <MobileNavLink href="/contact" text="Contact" onClick={closeMenu} />
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, text }) {
  return (
    <a href={href} className="nav-link">
      {text}
      <span className="nav-link-underline" />
    </a>
  );
}

function MobileNavLink({ href, text, onClick }) {
  return (
    <a href={href} onClick={onClick} className="mobile-nav-link">
      {text}
    </a>
  );
}
