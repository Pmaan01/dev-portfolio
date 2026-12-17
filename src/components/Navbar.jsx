import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => setIsOpen((v) => !v);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <NavLink to="/" className="navbar-brand" end>
              <img
                src="/favicon.png"
                alt=""
                className="navbar-logo-image"
              />
              <span>Parveen Maan</span>
            </NavLink>
          </div>

          <div className="navbar-desktop">
            <div className="navbar-desktop-links">
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {link.label}
                  <span className="nav-link-underline"></span>
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <button
              onClick={toggleMenu}
              className="mobile-menu-button"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              <div className={`hamburger-icon ${isOpen ? "open" : ""}`}>
                <span className="hamburger-line hamburger-line-top">
                  <div></div>
                </span>
                <span className="hamburger-line hamburger-line-middle">
                  <div></div>
                </span>
                <span className="hamburger-line hamburger-line-bottom">
                  <div></div>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? "open" : "closed"}`}>
        <div className="mobile-menu-content">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
