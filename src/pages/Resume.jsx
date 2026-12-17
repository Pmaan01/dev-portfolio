import React from "react";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import "./Resume.css";
export default function Resume() {
  const atAGlance = [
    { label: "Program", value: "Computer Systems Technology Diploma" },
    { label: "Graduation", value: "Graduated Dec 2025" },
    { label: "Focus", value: "Full-Stack Development & Technical Support" },
    { label: "Location", value: "Vancouver, BC (Canada)" },
  ];

  const coreStrengths = [
    "Build full-stack apps with Next.js, React, and TypeScript",
    "Design and integrate REST APIs, databases, and third-party services",
    "Debug, troubleshoot, and support production software for real users",
    "Collaborate effectively across engineering and support teams",
  ];

  const skills = {
    Frontend: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
    "Backend & Data": [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "PostgreSQL (Neon)",
      "Prisma ORM",
      "Redis (Upstash)",
      "SQL",
      "MongoDB",
    ],
    "Auth & Integrations": [
      "NextAuth.js",
      "Google OAuth",
      "Firebase",
      "Google Gemini",
      "Google Maps API",
      "TomTom Maps API",
      "Twilio",
      "Nodemailer",
    ],
    Languages: ["TypeScript", "JavaScript", "C#", "Python", "SQL"],
    "Tools & Platforms": [
      "Git",
      "GitHub",
      "Vercel",
      "Visual Studio",
      ".NET Framework",
    ],
    "Soft Skills": [
      "Team Collaboration",
      "Critical Thinking",
      "Time Management",
      "Communication",
    ],
  };

  const experience = [
    {
      title: "Software Developer Intern",
      company: "Kordova Tek",
      location: "Surrey, BC (Hybrid)",
      period: "May 2026 – October 2026",
      highlights: [
        "Built and maintained full-stack features using Next.js, React, and TypeScript for client-facing web applications",
        "Designed and integrated RESTful APIs and database schemas with PostgreSQL and Prisma ORM",
        "Implemented authentication flows with NextAuth.js and Google OAuth",
        "Collaborated with senior developers in code reviews to improve code quality and maintainability",
        "Deployed and monitored applications on Vercel, troubleshooting production issues as they arose",
      ],
    },
    {
      title: "Technical Support Representative",
      company: "Kordova Tek",
      location: "Surrey, BC (Hybrid)",
      period: "January 2026 – October 2026",
      highlights: [
        "Diagnosed and resolved technical issues for customers across web and software products",
        "Documented recurring issues and solutions to improve internal support resources",
        "Worked cross-functionally with developers to escalate and track bug fixes",
        "Communicated technical concepts clearly to non-technical users",
      ],
    },
    {
      title: "Tech Operations Specialist – QA & Diagnostics",
      company: "Sphere",
      location: "Vancouver, BC (On-site)",
      period: "June 2025 – June 2026",
      highlights: [
        "Ran detailed functionality testing on smartphones, tablets, and laptops to verify resale quality standards",
        "Maintained accurate diagnostics, shipping, and device-history records in internal tracking systems",
        "Coordinated with customers and internal teams to resolve processing issues quickly",
        "Recommended workflow improvements that increased operational efficiency and throughput",
      ],
    },
    {
      title: "Additional Experience",
      company: "Jan's on the Beach & Juke Fried Chicken",
      location: "White Rock and Vancouver, BC",
      period: "2020 – 2024",
      highlights: [
        "Held restaurant operations and kitchen supervisory roles, including staff training, inventory management, and workflow coordination in high-volume, fast-paced environments",
        "Built transferable strengths in teamwork, time management, attention to detail, and problem-solving under pressure",
      ],
    },
  ];

  const projects = [
    {
      title: "Wishlet – Personalized Wishes & Surprise Experiences Platform",
      period: "Ongoing",
      tech: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Upstash Redis, Vercel Blob, Nodemailer, Vercel, GitHub Actions",
      description:
        "Platform for creating and sharing personalized wishes and surprise experiences through shareable links, with animated reveals, passwordless auth, keepsake exports, and Android support.",
    },
    {
      title: "SmartCity Service Platform – AI-Powered Civic Engagement Application",
      period: "Personal Project",
      tech: "Next.js, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Prisma ORM, NextAuth.js, Google Gemini, Firebase, Google Maps API, Twilio, Nodemailer, Vercel",
      description:
        "Full-stack platform enabling citizens to report municipal issues with photos and map locations, with AI-powered categorization and an admin dashboard for managing reports.",
    },
    {
      title: "Parkify – Smart City Parking Availability App",
      period: "May 2025 – June 2025",
      tech: "React.js, JavaScript, Node.js, MongoDB, Express.js, Google Maps API",
      description:
        "Built a full-stack web app to predict and display parking availability using user-reported data and external APIs.",
    },
    {
      title: "GuessMate – Image Guessing Game",
      period: "Sep 2024 - Dec 2024",
      tech: "C# .NET, SQL, WPF, Visual Studio",
      description:
        "Developed an interactive desktop game where users identify the correct image from shuffled options within limited attempts.",
    },
  ];

  return (
    <div className="resume-page">
      <div className="container">
        {/* Header */}
        <Reveal>
        <div className="resume-header">
          <span className="eyebrow">Resume</span>
          <h1>Parveen Maan</h1>
          <p className="resume-subtitle">
            Computer Systems Technology Graduate &amp; Full-Stack Developer
          </p>
          <div className="resume-actions">
            <a
              href="/ParveenMaan_Resume.pdf"
              className="cta-button"
              download="ParveenMaan_Resume.pdf"
            >
              Download Resume
            </a>
            <a
              href="mailto:maanparveen47@gmail.com"
              className="cta-button secondary"
            >
              Email Me
            </a>
          </div>
        </div>
        </Reveal>

        <Reveal delay={0.05}>
        <div className="resume-section at-a-glance">
          <h2 className="section-title">
            <span>Overview</span>
            At a Glance
          </h2>
          <div className="glance-grid">
            {atAGlance.map((item) => (
              <div key={item.label} className="glance-card">
                <p className="glance-label">{item.label}</p>
                <p className="glance-value">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Profile Card */}
        <Reveal delay={0.1}>
        <TiltCard as="div" tiltStrength={3} glare={false} className="profile-card">
          <div className="profile-avatar">PM</div>
          <h2>Parveen Maan</h2>
          <p className="citizenship">Canadian Citizen</p>
          <div className="contact-info">
            <div className="contact-item">
              Vancouver, BC
            </div>
            <div className="contact-item">
              <a href="mailto:maanparveen47@gmail.com">
                maanparveen47@gmail.com
              </a>
            </div>
            <div className="contact-item">
              <a
                href="https://github.com/Pmaan01"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>

            <div className="contact-item">
              <a
                href="https://www.linkedin.com/in/parveenmaan/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </TiltCard>
        </Reveal>

        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Focus</span>
            Core Strengths
          </h2>
          <ul className="highlights">
            {coreStrengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
        </Reveal>

        {/* Professional Summary */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Profile</span>
            Professional Summary
          </h2>
          <p className="summary-text">
            Computer Systems Technology graduate with hands-on experience in
            full-stack development, technical support, and QA across internship
            and operational roles. I build user-focused applications with
            Next.js, React, TypeScript, and Node.js, integrating databases, auth,
            and third-party APIs end to end. Through projects like the SmartCity
            Service Platform, Parkify, and GuessMate, I have strengthened my
            problem-solving, communication, and delivery skills in fast-paced
            environments.
          </p>
        </div>
        </Reveal>

        {/* Work Experience */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Experience</span>
            Work History
          </h2>
          {experience.map((job, index) => (
            <div
              key={index}
              className={`experience-item ${index !== experience.length - 1 ? "bordered" : ""}`}
            >
              <div className="experience-header">
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <p className="company">
                    {job.company} – {job.location}
                  </p>
                </div>
                <span className="period">{job.period}</span>
              </div>
              <ul className="highlights">
                {job.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </Reveal>

        {/* Project-Based Experience */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Builds</span>
            Project-Based Experience
          </h2>
          {projects.map((project, index) => (
            <div
              key={index}
              className={`experience-item ${index !== projects.length - 1 ? "bordered" : ""}`}
            >
              <div className="experience-header">
                <h3>{project.title}</h3>
                <span className="period">{project.period}</span>
              </div>
              <p className="tech-stack">{project.tech}</p>
              <p className="description">{project.description}</p>
            </div>
          ))}
        </div>
        </Reveal>

        {/* Education */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Academics</span>
            Education
          </h2>
          <div className="education-item">
            <div className="experience-header">
              <div className="job-info">
                <h3>Diploma: Computer Systems Technology</h3>
                <p className="company">
                  Vancouver Community College - Vancouver, BC
                </p>
              </div>
              <span className="period">Graduated Dec 2025</span>
            </div>
            <p className="description">
              Two-year program covering software development, databases,
              networking, IT systems, cloud computing, computer security, and
              mobile application development.
            </p>
            <ul className="education-details">
              <li>
                Gained skills in programming (C++, Python, C#, JavaScript),
                databases, and UI/UX design
              </li>
              <li>
                Completed real-world projects including Parkify, a full-stack
                web app built using React.js, HTML, JavaScript, Node.js, and
                MongoDB
              </li>
              <li>
                Trained in cloud computing, computer security, and mobile
                application development
              </li>
              <li>
                Used modern tools such as Visual Studio Code, Git, and Microsoft
                Copilot throughout development workflows
              </li>
            </ul>
          </div>

          <div className="education-item">
            <div className="experience-header">
              <div className="job-info">
                <h3>Associate of Arts: Health Sciences</h3>
                <p className="company">Langara College - Vancouver, BC</p>
              </div>
              <span className="period">Apr 2019</span>
            </div>
            <ul className="education-details">
              <li>
                Gained skills in data analysis, research methods, and ethics
              </li>
              <li>
                Built strong critical thinking and communication abilities
              </li>
              <li>
                Studied privacy and information handling relevant to IT roles
              </li>
            </ul>
          </div>
        </div>
        </Reveal>

        {/* Skills */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Stack</span>
            Technical Skills
          </h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {skillList.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Volunteer Work */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Community</span>
            Volunteer Work
          </h2>
          <div className="experience-item">
            <div className="experience-header">
              <div className="job-info">
                <h3>Elections Canada</h3>
                <p className="company">Surrey, BC</p>
              </div>
              <span className="period">Apr 2025</span>
            </div>
            <ul className="highlights">
              <li>
                Ensured accuracy and transparency in vote counting during
                Election Day
              </li>
              <li>
                Maintained attention to detail while processing ballots under
                tight deadlines
              </li>
              <li>
                Collaborated with team members for efficient vote counting
              </li>
              <li>
                Followed strict guidelines to ensure compliance with election
                standards
              </li>
            </ul>
          </div>
        </div>
        </Reveal>

        {/* Languages */}
        <Reveal>
        <div className="resume-section">
          <h2 className="section-title">
            <span>Fluency</span>
            Languages
          </h2>
          <div className="languages-grid">
            <div className="language-item english">
              <h3>English</h3>
              <p>Fluent</p>
            </div>
            <div className="language-item hindi">
              <h3>Hindi</h3>
              <p>Native</p>
            </div>
            <div className="language-item punjabi">
              <h3>Punjabi</h3>
              <p>Native</p>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Call to Action */}
        <Reveal>
        <div className="resume-cta">
          <div className="cta-content">
            <h3>Ready to Make an Impact</h3>
            <p>
              I'm actively seeking opportunities to contribute to innovative
              tech projects and grow as a developer. Let's connect and discuss
              how I can add value to your team.
            </p>
            <div className="cta-buttons">
              <a
                href="mailto:maanparveen47@gmail.com"
                className="cta-button secondary"
              >
                Contact Me
              </a>
              <a href="/Projects" className="cta-button">
                View Projects
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </div>
  );
}
