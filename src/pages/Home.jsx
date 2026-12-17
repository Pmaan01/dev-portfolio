import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import "./Home.css";

const Hero3D = lazy(() => import("../components/Hero3D"));

export default function Home() {
  return (
    <div className="home-container">
      {/* 3D WebGL backdrop */}
      <Suspense fallback={null}>
        <Hero3D className="home-hero3d" />
      </Suspense>

      <div className="home-content">
        {/* Hero Section */}
        <div className="hero-section">
          <motion.div
            className="hero-avatar"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow">Full-Stack Developer</span>

            <img
              src="/parveenmaan.jpg"
              alt="Parveen Maan"
              className="avatar-image"
            />

            <h1 className="hero-title">
              Hi, I'm <span className="hero-name">Parveen Maan</span>
            </h1>
            <p className="hero-subtitle">
              Building thoughtful, full-stack web applications.
            </p>
            <p className="hero-description">
              Computer Systems Technology Graduate, Vancouver Community College
            </p>
          </motion.div>

          <motion.div
            className="action-buttons"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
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
            className="contact-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="contact-item">
              <span>Vancouver, BC</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Stats */}
        <div className="stats-grid">
          {[
            { number: "2+ Years", label: "Coding Experience" },
            { number: "4 Projects", label: "Full-Stack Apps" },
            { number: "Multiple", label: "Tech Stacks" },
            { number: "Dev & Support", label: "Internship Roles" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <TiltCard className="stat-card" tiltStrength={8}>
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* About Section */}
        <Reveal>
          <div className="about-section">
            <span className="eyebrow">About</span>
            <h2 className="about-title">A bit about me</h2>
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
            <span className="eyebrow">Toolbox</span>
            <h2 className="skills-title">Technical Skills</h2>
            <div className="skills-grid">
              <div className="skills-category">
                <h3 className="skills-category-title">Frontend</h3>
                <div className="skills-tags">
                  {[
                    "Next.js",
                    "React",
                    "TypeScript",
                    "JavaScript",
                    "Tailwind CSS",
                    "HTML",
                    "CSS",
                  ].map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skills-category">
                <h3 className="skills-category-title">Backend &amp; Data</h3>
                <div className="skills-tags">
                  {[
                    "Node.js",
                    "Express.js",
                    "RESTful APIs",
                    "PostgreSQL",
                    "Prisma ORM",
                    "MongoDB",
                    "SQL",
                  ].map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skills-category">
                <h3 className="skills-category-title">Auth &amp; Integrations</h3>
                <div className="skills-tags">
                  {[
                    "NextAuth.js",
                    "Google OAuth",
                    "Firebase",
                    "Google Gemini",
                    "Google Maps API",
                    "Twilio",
                  ].map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skills-category">
                <h3 className="skills-category-title">Tools &amp; Platforms</h3>
                <div className="skills-tags">
                  {[
                    "Git",
                    "GitHub",
                    "Vercel",
                    "Visual Studio",
                    "C#",
                    "Python",
                  ].map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quick Links */}
        <Reveal delay={0.1}>
          <div className="connect-section">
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
