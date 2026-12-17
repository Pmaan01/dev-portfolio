import React from "react";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <span className="footer-name">Parveen Maan</span>
        <div className="footer-links">
          <a href="mailto:maanparveen47@gmail.com">maanparveen47@gmail.com</a>
          <a
            href="https://www.linkedin.com/in/parveenmaan/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Pmaan01"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <span className="footer-copyright">&copy; {year} Parveen Maan</span>
      </div>
    </footer>
  );
}
