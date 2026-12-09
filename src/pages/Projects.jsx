import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Wishlet",
    subtitle: "Personalized Wishes and Surprise Experiences",
    description:
      "A web platform for creating and sharing personalized wishes and surprise experiences. Creators can add messages and media, then send a unique link so recipients can enjoy the reveal.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Upstash Redis",
      "Vercel Blob",
      "Nodemailer",
      "Vercel",
    ],
    highlights: [
      "Creates shareable surprise experiences with unique links",
      "Implements passwordless email sign-in and signed session cookies",
      "Supports audio uploads, animated reveals, confetti, and QR codes",
      "Generates PNG keepsakes and animated GIF exports",
      "Uses Redis, Blob storage, rate limiting, and scheduled cleanup",
      "Includes Android Trusted Web Activity domain association configuration",
    ],
    links: [
      { label: "Visit Wishlet", url: "https://wishlet.app", kind: "demo" },
    ],
    featured: true,
    privateSource: true,
    icon: "✨",
  },
  {
    title: "SmartCity Service Platform",
    subtitle: "AI-Assisted Civic Engagement",
    description:
      "A full-stack civic engagement platform where residents can report city issues, track progress, and receive status notifications. Administrators can review reports and manage issue updates.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Google Gemini",
      "Firebase",
      "Google Maps",
      "Twilio",
    ],
    highlights: [
      "Supports location-aware reports with optional photo uploads",
      "Uses Gemini to assist issue categorization and prioritization",
      "Includes citizen dashboards and an administrator workflow",
      "Synchronizes status changes through Firebase Realtime Database",
      "Supports in-app, email, and opt-in SMS notifications",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Pmaan01/SmartCityApp",
        kind: "github",
      },
      {
        label: "Live Demo",
        url: "https://smart-city-app-git-master-pmaan01s-projects.vercel.app",
        kind: "demo",
      },
    ],
    featured: true,
    icon: "🏙️",
  },
  {
    title: "Parkify",
    subtitle: "Smart City Parking Assistant",
    description:
      "A mobile-friendly parking application that combines interactive maps, crowdsourced availability updates, reward points, parking sessions, and a Stripe payment flow.",
    tech: [
      "React",
      "JavaScript",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Leaflet",
      "Stripe",
    ],
    highlights: [
      "Visualizes parking locations through an interactive map",
      "Allows users to report availability and contribute community updates",
      "Includes parking confirmation, session timing, and history",
      "Uses reward points to encourage helpful parking reports",
      "Integrates Stripe checkout into the parking flow",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Pmaan01/Parkify-Web-App",
        kind: "github",
      },
      {
        label: "Live Demo",
        url: "https://parkify-web-app-xi.vercel.app/",
        kind: "demo",
      },
    ],
    featured: false,
    icon: "🚗",
  },
  {
    title: "GuessMate",
    subtitle: "C# Image Guessing Desktop Game",
    description:
      "An interactive desktop game where players use image clues and hints to identify the correct answer within limited attempts. The project uses WPF for its interface and SQL Server for game data.",
    tech: ["C#", ".NET", "WPF", "SQL Server", "Visual Studio"],
    highlights: [
      "Includes game setup, theme selection, and image preparation",
      "Supports image uploads with hints",
      "Tracks rounds, turns, and player scores",
      "Displays final scores at the end of a game",
      "Uses object-oriented design and relational data storage",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Pmaan01/GuessMate",
        kind: "github",
      },
    ],
    featured: false,
    icon: "🎮",
  },
];

export default function Projects() {
  return (
    <main className="projects-container">
      <div className="projects-content">
        <header className="projects-header">
          <h1 className="projects-title">Selected Projects</h1>
          <p className="projects-subtitle">
            A selection of products and applications demonstrating full-stack
            development, integrations, databases, and desktop application
            development.
          </p>
        </header>

        <section className="projects-grid" aria-label="Project portfolio">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`project-card ${project.featured ? "featured-ring" : ""}`}
            >
              {project.featured && (
                <div className="featured-badge">
                  <span>Featured Project</span>
                </div>
              )}

              <div className="project-content">
                <header className="project-header">
                  <div className="project-info">
                    <div aria-hidden="true" style={{ fontSize: "2rem" }}>
                      {project.icon}
                    </div>
                    <h2>{project.title}</h2>
                    <p className="project-subtitle">{project.subtitle}</p>
                    {project.privateSource && (
                      <p className="project-period">
                        Private source repository · Public product demo
                      </p>
                    )}
                  </div>

                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        className={`project-link ${link.kind === "demo" ? "demo-link" : "github-link"}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </header>

                <p className="project-description">{project.description}</p>

                <div className="project-details">
                  <section className="project-section">
                    <h3>Highlights</h3>
                    <ul className="highlights-list">
                      {project.highlights.map((highlight) => (
                        <li className="highlight-item" key={highlight}>
                          <span className="highlight-bullet" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="project-section">
                    <h3>Technologies</h3>
                    <div className="tech-tags">
                      {project.tech.map((technology) => (
                        <span className="tech-tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="cta-section">
          <div className="cta-card">
            <div className="cta-icon" aria-hidden="true">🤝</div>
            <h2 className="cta-title">Let&apos;s build something useful</h2>
            <p className="cta-description">
              Explore the public repositories, try the live Wishlet product, or
              get in touch to discuss software development opportunities and
              collaboration.
            </p>
            <div className="cta-buttons">
              <a
                href="https://github.com/Pmaan01"
                className="cta-button cta-primary"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile
              </a>
              <a
                href="mailto:maanparveen47@gmail.com"
                className="cta-button cta-secondary"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
