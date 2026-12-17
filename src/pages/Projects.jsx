import React from "react";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Wishlet",
      subtitle: "Personalized Wishes & Surprise Experiences Platform",
      description:
        "A platform for creating and sharing personalized wishes and surprise experiences. Add a message and media, build an experience around the reveal, and share it through a unique link — with animated reveals, confetti, keepsake exports, and Android support.",
      tech: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "Framer Motion",
        "Upstash Redis",
        "Vercel Blob",
        "jose (JWT)",
        "Nodemailer",
        "qrcode",
        "Vercel",
        "GitHub Actions",
      ],
      highlights: [
        "Built shareable surprise experiences with animated reveals, confetti, and audio/background music support",
        "Implemented passwordless email sign-in with signed JWT sessions (HS256, HttpOnly, Secure cookies)",
        "Used Upstash Redis for shared surprise data and rate limiting, and Vercel Blob for media storage",
        "Added keepsake exports (image and GIF) and QR code generation for sharing surprise links",
        "Configured Android Trusted Web Activity (TWA) support alongside the Next.js web app",
        "Set up CI with GitHub Actions running lint, type-check, and build on every pull request",
      ],
      github: null,
      demo: "https://wishlet.app",
      period: "2026 – Present",
      featured: true,
      image: "/wishlet-preview.png",
      stats: [{ label: "Personal Project", sub: "Solo Build" }],
    },
    {
      title: "SmartCity Service Platform",
      subtitle: "AI-Powered Civic Engagement Application",
      description:
        "A full-stack platform enabling citizens to report municipal issues with photos and map locations, with AI-powered categorization and an admin dashboard for managing and resolving reports.",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Neon PostgreSQL",
        "Prisma ORM",
        "NextAuth.js",
        "Google Gemini",
        "Firebase",
        "Google Maps API",
        "Twilio",
        "Nodemailer",
        "Vercel",
      ],
      highlights: [
        "Built citizen-facing reporting flow with photo uploads and map-based location tagging",
        "Integrated Google Gemini to automatically categorize and prioritize submitted reports",
        "Implemented authentication and role-based access with NextAuth.js and Google OAuth",
        "Built an admin dashboard for tracking, managing, and resolving civic reports",
        "Added SMS and email notifications via Twilio and Nodemailer for status updates",
      ],
      github: "https://github.com/Pmaan01/SmartCityApp",
      demo: null,
      period: "2025",
      featured: false,
      stats: [{ label: "Personal Project", sub: "Solo Build" }],
    },
    {
      title: "Parkify",
      subtitle: "Smart City Parking Availability App",
      description:
        "A full-stack web application that predicts and displays real-time parking availability using user-reported data and external APIs. Helps drivers locate free and paid parking spots across major city areas.",
      tech: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "Google Maps API",
        "Vercel",
        "Render",
      ],
      highlights: [
        "Interactive map with React Leaflet displaying dynamic parking spot markers",
        "Integrated Google Maps API for navigation with return confirmation",
        "Crowdsourcing feedback system with reward points for user engagement",
        "Unified paid (API) and free (MongoDB) parking data into single schema",
        "Deployed frontend on Vercel and backend API on Render for seamless integration",
      ],
      github: "https://github.com/Pmaan01/Parkify-Web-App",
      demo: "https://parkify-web-app-xi.vercel.app/",
      period: "May 2025 – June 2025",
      featured: false,
      image: "/parkify-preview.png",
      stats: [{ label: "Full-Stack", sub: "Web + API" }],
    },
    {
      title: "GuessMate",
      subtitle: "Interactive Image Guessing Game",
      description:
        "An interactive desktop game challenging users to identify correct images from shuffled sets within limited attempts. Built with object-oriented programming principles and SQL database integration for high scores.",
      tech: ["C# .NET", "SQL", "WPF", "Visual Studio", "GitHub Actions"],
      highlights: [
        "Built interactive user experience with real-time feedback and engagement",
        "Score tracking and leaderboard, themed rounds, hints and attempt limits",
        "Set up GitHub Actions for automated testing and deployment workflows",
        "Applied clean architecture and OOP best practices for maintainable code",
        "Implemented game logic with limited attempts and scoring system",
      ],
      github: "https://github.com/Pmaan01/GuessMate",
      demo: null,
      period: "Sep 2024 - Dec 2024",
      featured: false,
      stats: [{ label: "Desktop App", sub: "C# · WPF · SQLite" }],
    },
  ];

  return (
    <div className="projects-container">
      <div className="projects-content">
        <Reveal>
          <div className="projects-header">
            <span className="eyebrow">Selected Work</span>
            <h1 className="display-heading">
              <span className="display-heading-line">My</span>
              <span className="display-heading-line display-heading-accent">
                projects
              </span>
            </h1>
            <p className="projects-subtitle">
              Full-stack applications showcasing my development skills and
              problem-solving approach. Each project demonstrates different
              aspects of modern web development.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={index} delay={index * 0.08}>
            <TiltCard
              tiltStrength={4}
              glare={false}
              className={`project-card ${project.featured ? "featured-ring" : ""}`}
            >
              {project.featured && (
                <div className="featured-badge">
                  <span>Featured Project</span>
                </div>
              )}

              {project.image && (
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                  />
                </div>
              )}

              <div className="project-content">
                <div className="project-header">
                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <div className="project-period">
                      <span>{project.period}</span>
                    </div>
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        className="project-link github-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="project-link demo-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-details">
                  <div className="project-section">
                    <h4>Key Highlights</h4>
                    <ul className="highlights-list">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="highlight-item">
                          <span className="highlight-bullet"></span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-section">
                    <h4>Technologies Used</h4>
                    <div className="tech-tags">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Project Stats */}
                    <div className="project-stats">
                      <div
                        className="stats-grid"
                        style={{
                          gridTemplateColumns: `repeat(${project.stats.length}, 1fr)`,
                        }}
                      >
                        {project.stats.map((stat) => (
                          <div key={stat.label}>
                            <div className="stat-item">{stat.label}</div>
                            <div className="stat-label">{stat.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Call to Action */}
        <Reveal>
        <div className="cta-section">
          <div className="cta-card">
            <h3 className="cta-title">Want to see more?</h3>
            <p className="cta-description">
              Check out my GitHub profile for additional projects, code samples,
              and contributions to open source projects.
            </p>
            <div className="cta-buttons">
              <a
                href="https://github.com/Pmaan01"
                className="cta-button cta-primary"
              >
                View GitHub Profile
              </a>
              <a
                href="mailto:maanparveen47@gmail.com"
                className="cta-button cta-secondary"
              >
                Let's Collaborate
              </a>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Skills Showcase */}
        <Reveal>
        <div className="skills-showcase">
          <h3 className="skills-title">Technologies I Work With</h3>
          <div className="skills-grid">
            <div className="skill-category">
              <h4 className="skill-name">Frontend</h4>
              <p className="skill-description">
                Next.js, React, TypeScript, Tailwind CSS
              </p>
            </div>
            <div className="skill-category">
              <h4 className="skill-name">Backend</h4>
              <p className="skill-description">
                Node.js, Express, PostgreSQL, Prisma ORM
              </p>
            </div>
            <div className="skill-category">
              <h4 className="skill-name">Integrations</h4>
              <p className="skill-description">
                NextAuth.js, Google Gemini, Firebase, Twilio
              </p>
            </div>
            <div className="skill-category">
              <h4 className="skill-name">Languages</h4>
              <p className="skill-description">
                TypeScript, JavaScript, C#, Python
              </p>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </div>
  );
}
