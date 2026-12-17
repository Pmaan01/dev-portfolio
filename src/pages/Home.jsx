import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import "./Home.css";

const Hero3D = lazy(() => import("../components/Hero3D"));

const skillCategories = [
  {
    name: "Frontend",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    name: "Backend & Data",
    items: ["Node.js", "Express.js", "RESTful APIs", "PostgreSQL", "Prisma ORM", "MongoDB", "SQL"],
  },
  {
    name: "Auth & Integrations",
    items: ["NextAuth.js", "Google OAuth", "Firebase", "Google Gemini", "Google Maps API", "Twilio"],
  },
  {
    name: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Visual Studio", "C#", "Python"],
  },
];

export default function Home() {
  return (
    <div className="home-container">
      {/* 3D WebGL backdrop */}
      <Suspense fallback={null}>
        <Hero3D className="home-hero3d" />
      </Suspense>

      <div className="home-content">
        {/* Hero Section */}
        <div className="hero-section hero-split">
          <div className="hero-text-block">
            <motion.div
              className="hero-badge-row"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="/parveenmaan.jpg"
                alt="Parveen Maan"
                className="hero-avatar-badge"
              />
              <span className="eyebrow">Full-Stack Developer · Vancouver, BC</span>
            </motion.div>

            <motion.h1
              className="hero-display"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="hero-display-line">Hi, I'm</span>
              <span className="hero-display-line hero-display-accent">
                Parveen Maan
              </span>
            </motion.h1>

            <motion.div
              className="hero-divider"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="hero-subtitle">
                Building thoughtful, full-stack web applications.
              </p>
              <p className="hero-description">
                Computer Systems Technology Graduate, Vancouver Community
                College
              </p>
            </motion.div>

            <motion.div
              className="action-buttons"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="mailto:maanparveen47@gmail.com" className="btn-primary">
                Get In Touch
              </a>
              <a
                href="/ParveenMaan_Resume.pdf"
                className="btn-secondary"
                download="ParveenMaan_Resume.pdf"
              >
                Download Resume
              </a>
            </motion.div>

            <motion.div
              className="hero-stat-strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              {[
                { number: "2+ Years", label: "Coding Experience" },
                { number: "4 Projects", label: "Full-Stack Apps" },
                { number: "Multiple", label: "Tech Stacks" },
                { number: "Dev & Support", label: "Internship Roles" },
              ].map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <span className="hero-stat-number">{stat.number}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="hero-visual-spacer" aria-hidden="true" />
        </div>

        {/* About Section */}
        <Reveal>
          <div className="about-section">
            <div className="section-divider" />
            <h2 className="display-heading">
              <span className="display-heading-line">A bit</span>
              <span className="display-heading-line display-heading-accent">
                about me
              </span>
            </h2>
            <div className="about-grid">
              <div>
                <p className="about-text">
                  I'm a Computer Systems Technology graduate with hands-on
                  experience in full-stack development, technical support, and
                  software testing. I'm passionate about building meaningful
                  technology solutions that solve real-world problems.
                </p>
                <p className="about-text">
                  Through internship and operational roles, I've worked across
                  the full stack &mdash; from building features with Next.js and
                  React to integrating databases, auth, and third-party APIs
                  &mdash; bringing a unique blend of technical skill and
                  practical experience to every project I work on.
                </p>
              </div>
              <div>
                <h3 className="about-focus-title">Current Focus</h3>
                <ul className="about-list">
                  <li>Computer Systems Technology Diploma (Graduated Dec 2025)</li>
                  <li>Building full-stack applications with Next.js &amp; React</li>
                  <li>Integrating AI, auth, and third-party APIs</li>
                  <li>Growing technical support and QA experience</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Featured Skills */}
        <Reveal delay={0.1}>
          <div className="skills-section">
            <div className="section-divider" />
            <h2 className="display-heading">
              <span className="display-heading-line">Technical</span>
              <span className="display-heading-line display-heading-accent">
                skills
              </span>
            </h2>
            <div className="skills-wall">
              {skillCategories.map((category) => (
                <div className="skills-row" key={category.name}>
                  <span className="skills-row-label">{category.name}</span>
                  <div className="skills-row-tags">
                    {category.items.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Quick Links */}
        <Reveal delay={0.1}>
          <div className="connect-section">
            <div className="section-divider" />
            <h3 className="connect-title">Connect With Me</h3>
            <div className="social-links">
              <a
                href="https://github.com/Pmaan01"
                className="social-link"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                GH
              </a>
              <a
                href="https://www.linkedin.com/in/parveenmaan/"
                className="social-link"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                in
              </a>
              <a
                href="mailto:maanparveen47@gmail.com"
                className="social-link"
                aria-label="Email"
              >
                @
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
