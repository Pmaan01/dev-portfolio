import React from "react";
import "./Home.css";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Prisma", "C#", ".NET"],
  },
  {
    title: "Data and cloud",
    skills: ["PostgreSQL", "MongoDB", "SQL Server", "Redis", "Firebase", "Vercel", "Render"],
  },
  {
    title: "Integrations and tools",
    skills: ["Google Gemini", "Google Maps", "Twilio", "Stripe", "Git", "GitHub Actions", "Postman"],
  },
];

export default function Home() {
  return (
    <main className="home-container">
      <div className="home-content">
        <section className="hero-section">
          <div className="hero-avatar">
            <img
              src="/parveenmaan.jpg"
              alt="Parveen Maan"
              className="avatar-image"
            />
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-name">Parveen Maan</span> 👋
          </h1>
          <p className="hero-subtitle">
            Software Developer · Full-Stack Development · Product Builder
          </p>
          <p className="hero-description">
            I build practical web applications by connecting thoughtful user
            experiences with reliable backend services, APIs, and data.
          </p>

          <div className="action-buttons">
            <a href="/projects" className="btn-primary">
              Explore Projects
            </a>
            <a href="/ParveenMaan_Resume.pdf" className="btn-secondary" download>
              Download Resume
            </a>
            <a
              href="https://wishlet.app"
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              Visit Wishlet
            </a>
          </div>

          <div className="contact-info">
            <a
              className="contact-item"
              href="https://github.com/Pmaan01"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="contact-item"
              href="https://www.linkedin.com/in/parveenmaan/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a className="contact-item" href="mailto:maanparveen47@gmail.com">
              Email
            </a>
          </div>
        </section>

        <section className="stats-grid" aria-label="Professional focus">
          <article className="stat-card">
            <div className="stat-icon" aria-hidden="true">✨</div>
            <h2 className="stat-number">Wishlet</h2>
            <p className="stat-label">Building a digital wishes and surprises platform</p>
          </article>
          <article className="stat-card">
            <div className="stat-icon" aria-hidden="true">🏙️</div>
            <h2 className="stat-number">SmartCity</h2>
            <p className="stat-label">AI-assisted civic engagement application</p>
          </article>
          <article className="stat-card">
            <div className="stat-icon" aria-hidden="true">🗺️</div>
            <h2 className="stat-number">Parkify</h2>
            <p className="stat-label">Map-based parking and community reporting</p>
          </article>
        </section>

        <section className="about-section">
          <h2 className="about-title">About Me</h2>
          <div className="about-grid">
            <div>
              <p className="about-text">
                I enjoy turning ideas into useful software. My project work
                spans full-stack web development, desktop applications,
                database design, API integrations, authentication, and
                deployment.
              </p>
              <p className="about-text">
                I completed a Software Developer Internship at Kordova Tek
                from May to October 2026. I studied Computer Systems
                Technology at Vancouver Community College and continue to
                strengthen my engineering skills through hands-on projects.
              </p>
            </div>
            <div>
              <h3 className="about-focus-title">What I focus on</h3>
              <ul className="about-list">
                <li>Building responsive, user-focused applications</li>
                <li>Designing backend APIs and data flows</li>
                <li>Integrating cloud services and third-party APIs</li>
                <li>Writing maintainable code and improving reliability</li>
                <li>Learning through testing, debugging, and iteration</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="skills-section">
          <h2 className="skills-title">Technical Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skills-category" key={group.title}>
                <h3 className="skills-category-title">{group.title}</h3>
                <div className="skills-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="connect-section">
          <h2 className="connect-title">Let&apos;s Connect</h2>
          <p className="hero-description">
            Interested in software development, product engineering, or
            collaborating on practical technology projects?
          </p>
          <div className="social-links">
            <a
              href="https://github.com/Pmaan01"
              className="social-link social-github"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              GH
            </a>
            <a
              href="https://www.linkedin.com/in/parveenmaan/"
              className="social-link social-linkedin"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              in
            </a>
            <a
              href="mailto:maanparveen47@gmail.com"
              className="social-link social-email"
              aria-label="Email"
            >
              @
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
