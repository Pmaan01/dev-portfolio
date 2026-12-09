import React from "react";
import "./Resume.css";

const skills = {
  "Frontend": ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  "Backend": ["Node.js", "Express.js", "REST APIs", "Prisma", "C#", ".NET"],
  "Databases and storage": ["PostgreSQL", "MongoDB", "SQL Server", "Redis", "Firebase", "Vercel Blob"],
  "Cloud and integrations": ["Vercel", "Render", "Google Gemini", "Google Maps", "Twilio", "Stripe"],
  "Developer tools": ["Git", "GitHub", "GitHub Actions", "Postman", "Visual Studio", "VS Code"],
};

const experience = [
  {
    title: "Software Developer Intern",
    company: "Kordova Tek Inc.",
    period: "May 2026 – October 2026",
    highlights: [
      "Completed a software development internship in a professional software team environment.",
      "Worked with modern web development technologies and applied software development practices through project work.",
    ],
  },
  {
    title: "Line Cook",
    company: "Jan's on the Beach",
    location: "White Rock, BC",
    period: "July 2022 – March 2024",
    highlights: [
      "Worked collaboratively in a fast-paced team environment while maintaining quality and consistency.",
      "Managed time and priorities during peak service periods.",
      "Built communication, adaptability, and problem-solving skills.",
    ],
  },
  {
    title: "Kitchen Supervisor",
    company: "Juke Fried Chicken",
    location: "Vancouver, BC",
    period: "January 2020 – June 2022",
    highlights: [
      "Coordinated daily kitchen operations and supported team training.",
      "Managed inventory and supplier orders while maintaining operational standards.",
      "Adapted staffing and workflows to changing customer demand.",
    ],
  },
];

const projects = [
  {
    title: "Wishlet — Personalized Wishes and Surprise Experiences",
    period: "Current product",
    tech: "Next.js 16, React 19, TypeScript, Tailwind CSS, Upstash Redis, Vercel Blob",
    description:
      "A web platform for creating and sharing personalized wishes and surprise experiences, with shareable links, passwordless sign-in, audio uploads, animated reveals, QR codes, and PNG/GIF exports.",
    url: "https://wishlet.app",
    linkLabel: "Visit Wishlet",
  },
  {
    title: "SmartCity Service Platform",
    period: "Full-stack project",
    tech: "Next.js 16, TypeScript, PostgreSQL, Prisma, Google Gemini, Firebase, Google Maps, Twilio",
    description:
      "A civic engagement platform for location-aware issue reporting, AI-assisted categorization, status tracking, administrator workflows, and in-app/email/SMS notifications.",
    url: "https://github.com/Pmaan01/SmartCityApp",
    linkLabel: "View repository",
  },
  {
    title: "Parkify — Smart City Parking Assistant",
    period: "Full-stack project",
    tech: "React, JavaScript, Node.js, Express, MongoDB, Leaflet, Stripe",
    description:
      "A parking application combining interactive maps, crowdsourced availability reports, rewards, parking sessions, history, and a payment flow.",
    url: "https://github.com/Pmaan01/Parkify-Web-App",
    linkLabel: "View repository",
  },
  {
    title: "GuessMate — Image Guessing Desktop Game",
    period: "Desktop application",
    tech: "C#, .NET, WPF, SQL Server",
    description:
      "An image-and-hint guessing game with theme selection, image uploads, gameplay rounds, and score tracking.",
    url: "https://github.com/Pmaan01/GuessMate",
    linkLabel: "View repository",
  },
];

export default function Resume() {
  return (
    <main className="resume-page">
      <div className="container">
        <header className="resume-header">
          <h1>Experience & Projects</h1>
          <p className="resume-subtitle">
            Software Developer · Full-Stack Development
          </p>
          <a
            href="/ParveenMaan_Resume.pdf"
            className="cta-button"
            download="ParveenMaan_Resume.pdf"
          >
            <span aria-hidden="true" style={{ marginRight: "0.5rem" }}>📄</span>
            Download Resume PDF
          </a>
        </header>

        <section className="profile-card">
          <div className="profile-avatar">PM</div>
          <h2>Parveen Maan</h2>
          <p className="citizenship">Software Developer</p>
          <div className="contact-info">
            <div className="contact-item">
              <span aria-hidden="true">📍</span>
              British Columbia, Canada
            </div>
            <div className="contact-item">
              <span aria-hidden="true">📧</span>
              <a href="mailto:maanparveen47@gmail.com">maanparveen47@gmail.com</a>
            </div>
            <div className="contact-item">
              <span aria-hidden="true">📁</span>
              <a href="https://github.com/Pmaan01" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <div className="contact-item">
              <span aria-hidden="true">💼</span>
              <a href="https://www.linkedin.com/in/parveenmaan/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">👤</span> Professional Summary</h2>
          <p className="summary-text">
            Software developer with hands-on experience building full-stack web
            applications and desktop software. Project work includes authentication,
            REST APIs, database integration, cloud services, AI integrations,
            interactive maps, media handling, and deployment. Interested in
            building maintainable software that solves practical user problems.
          </p>
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">💼</span> Experience</h2>
          {experience.map((job, index) => (
            <article
              key={job.title}
              className={`experience-item ${index !== experience.length - 1 ? "bordered" : ""}`}
            >
              <div className="experience-header">
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <p className="company">
                    {job.company}{job.location ? ` · ${job.location}` : ""}
                  </p>
                </div>
                <span className="period">{job.period}</span>
              </div>
              <ul className="highlights">
                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">🚀</span> Selected Projects</h2>
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`experience-item ${index !== projects.length - 1 ? "bordered" : ""}`}
            >
              <div className="experience-header">
                <h3>{project.title}</h3>
                <span className="period">{project.period}</span>
              </div>
              <p className="tech-stack">{project.tech}</p>
              <p className="description">{project.description}</p>
              <a href={project.url} target="_blank" rel="noreferrer">{project.linkLabel}</a>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">🎓</span> Education</h2>
          <article className="education-item">
            <div className="experience-header">
              <div className="job-info">
                <h3>Computer Systems Technology Diploma</h3>
                <p className="company">Vancouver Community College · Vancouver, BC</p>
              </div>
            </div>
            <p className="description">
              Coursework and project work in software development, programming,
              databases, networking, and IT systems.
            </p>
          </article>
          <article className="education-item">
            <div className="experience-header">
              <div className="job-info">
                <h3>Associate of Arts — Health Sciences</h3>
                <p className="company">Langara College · Vancouver, BC</p>
              </div>
              <span className="period">April 2019</span>
            </div>
          </article>
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">⚡</span> Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {skillList.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2 className="section-title"><span aria-hidden="true">🌐</span> Languages</h2>
          <div className="languages-grid">
            <div className="language-item english"><h3>English</h3><p>Fluent</p></div>
            <div className="language-item hindi"><h3>Hindi</h3><p>Native</p></div>
            <div className="language-item punjabi"><h3>Punjabi</h3><p>Native</p></div>
          </div>
        </section>

        <section className="resume-cta">
          <div className="cta-content">
            <h3>Let&apos;s Connect</h3>
            <p>
              I&apos;m interested in software development opportunities and
              collaborative projects. Get in touch to discuss how I can
              contribute to your team.
            </p>
            <div className="cta-buttons">
              <a href="mailto:maanparveen47@gmail.com" className="cta-button secondary">
                Contact Me
              </a>
              <a href="/projects" className="cta-button">
                View Projects
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
