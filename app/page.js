
"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Braces,
  Lightbulb,
  GraduationCap,
  ExternalLink,
  Moon,
  Sun,
  Users,
  HeartPulse,
  Gift
} from "lucide-react";

/* Fix for JSX apostrophe lint errors */
 /* eslint-disable react/no-unescaped-entities */

const projects = [
  {
    number: "01",
    title: "SkillSwap",
    type: "Campus community platform",
    description:
      "A peer-to-peer campus skill exchange concept that helps students connect, share what they know, and learn from one another.",
    tags: ["React", "JavaScript", "Supabase"],
    icon: Users,
    link: ""
  },
  {
    number: "02",
    title: "BloodConnect",
    type: "Social impact platform",
    description:
      "A blood donation platform concept designed to help people find potential donors and share urgent blood requirements.",
    tags: ["Node.js", "Express", "HTML", "CSS"],
    icon: HeartPulse,
    link: ""
  },
  {
    number: "03",
    title: "Referral App",
    type: "Referral and rewards concept",
    description:
      "A concept for a referral application where users can invite others to a service and keep track of referral activity and rewards.",
    tags: ["JavaScript", "React", "UI Design"],
    icon: Gift,
    link: ""
  }
];

const skills = [
  ["C Programming", "Programming"],
  ["Java", "Programming"],
  ["Python", "Programming"],
  ["JavaScript", "Programming"],
  ["HTML & CSS", "Web"],
  ["React", "Web"],
  ["Next.js", "Web"],
  ["Git & GitHub", "Tools"],
  ["Problem Solving", "Core"],
  ["Team Collaboration", "Core"]
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [notice, setNotice] = useState("");

  const nav = [
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Education",
    "Achievements",
    "Contact"
  ];

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
      !form.message.trim()
    ) {
      setNotice("Please complete every field with a valid email address.");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio message from ${form.name}`
    );

    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;

    setNotice(
      "Your email app should open with the message ready to send. Replace the placeholder email in the code first."
    );
  };

  return (
    <main className={light ? "site light" : "site"}>

      {/* HEADER */}

      <header className="header">
        <a className="logo" href="#home">
          R<span>.</span>
        </a>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Toggle theme"
            onClick={() => setLight(!light)}
          >
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <a className="button small" href="#contact">
            Let's talk <ArrowUpRight size={15} />
          </a>

          <button
            className="icon-btn mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HOME */}

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span /> OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <p className="hello">Hello, I'm</p>

          <h1>
            Ritiksha<span>.</span>
          </h1>

          <h2>
            Engineering student <em>&</em>
            <br /> aspiring developer.
          </h2>

          <p className="intro">
            I enjoy turning ideas into useful digital experiences.
            I’m learning, building projects, and exploring how
            technology can solve everyday problems.
          </p>

          <div className="hero-buttons">
            <a className="button" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a className="text-link" href="#about">
              More about me <ArrowDown size={16} />
            </a>
          </div>

          <div className="socials">
            <a
              href="https://github.com/Ritiksha24"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} /> GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} /> LinkedIn
            </a>

            <a href="mailto:YOUR_EMAIL@example.com">
              <Mail size={18} /> Email
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-card">
            <div className="card-top">
              <span>PORTFOLIO / 2026</span>
              <span className="live-dot" />
            </div>

            <div className="monogram">
              R<span>.</span>
            </div>

            <div className="card-bottom">
              <div>
                <b>Ritiksha</b>
                <small>Curious mind. Creative builder.</small>
              </div>
              <Code2 size={27} />
            </div>
          </div>

          <div className="float-tag tag-one">
            <Braces size={16} /> Building with code
          </div>

          <div className="float-tag tag-two">
            <Lightbulb size={16} /> Always learning
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          SCROLL TO EXPLORE <span />
        </a>
      </section>

      {/* ABOUT */}

      <section className="section-wrap section" id="about">
        <SectionTitle
          eyebrow="01 / ABOUT"
          title="A little about me."
          text="Curious about technology, motivated by learning, and excited to build things that make a difference."
        />

        <div className="about-grid">
          <div className="about-text">
            <p className="large-copy">
              I’m an engineering student at{" "}
              <strong>
                Sahyadri College of Engineering and Management
              </strong>
              , interested in software development, web technologies,
              and creative problem-solving.
            </p>

            <p>
              I like exploring new tools, working with others, and
              turning classroom concepts into practical projects.
              I’m currently strengthening my programming fundamentals
              and growing as a developer one project at a time.
            </p>

            <p>
              Outside coursework, I enjoy discovering ideas,
              collaborating on projects, and learning through
              hands-on experimentation.
            </p>

            <a className="inline-link" href="#contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-stats">
            <div className="stat">
              <span>01</span>
              <b>Learn</b>
              <small>Keep exploring new ideas and technologies.</small>
            </div>

            <div className="stat">
              <span>02</span>
              <b>Build</b>
              <small>Turn concepts into useful projects.</small>
            </div>

            <div className="stat">
              <span>03</span>
              <b>Grow</b>
              <small>Improve through feedback and practice.</small>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="section-wrap section" id="skills">
        <SectionTitle
          eyebrow="02 / TOOLKIT"
          title="Skills I'm developing."
          text="A growing toolkit across programming, web development, and collaboration."
        />

        <div className="skills-grid">
          {skills.map(([name, type], i) => (
            <div className="skill" key={name}>
              <span className="skill-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <b>{name}</b>
              <small>{type}</small>
            </div>
          ))}
        </div>

        <p className="note">
          Skill levels are intentionally not rated. Add or remove
          technologies to reflect what you can confidently use.
        </p>
      </section>

      {/* PROJECTS */}

      <section className="section-wrap section" id="projects">
        <SectionTitle
          eyebrow="03 / SELECTED WORK"
          title="Projects & experiments."
          text="A few projects and concepts I've explored through learning and collaboration."
        />

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-head">
                  <span>{project.number} / PROJECT</span>
                  <Icon size={25} />
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-foot">
                  <span>CASE STUDY</span>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="coming">Add project link</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="section-wrap section" id="experience">
        <SectionTitle
          eyebrow="04 / EXPERIENCE"
          title="Learning beyond lectures."
          text="Activities and experiences that help me develop practical skills."
        />

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-mark" />
            <div>
              <small>PROJECT EXPERIENCE</small>
              <h3>Collaborative college projects</h3>
              <p>
                Worked on student-focused project ideas involving
                planning, problem-solving, and building software
                features with a team.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-mark" />
            <div>
              <small>HACKATHON & TEAMWORK</small>
              <h3>Hackathon participation</h3>
              <p>
                Explored rapid ideation, teamwork, and presenting
                a solution under time constraints.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-mark" />
            <div>
              <small>CONTINUOUS LEARNING</small>
              <h3>Technical learning</h3>
              <p>
                Practising programming fundamentals and exploring
                modern web development tools through coursework
                and personal projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}

      <section className="section-wrap section" id="education">
        <SectionTitle
          eyebrow="05 / EDUCATION"
          title="My academic journey."
        />

        <div className="education-grid">
          <article className="education-card">
            <GraduationCap />
            <span>UNDERGRADUATE</span>
            <h3>Bachelor of Engineering</h3>
            <p>Sahyadri College of Engineering and Management</p>
            <small>Currently pursuing</small>
          </article>

          <article className="education-card">
            <GraduationCap />
            <span>PRE-UNIVERSITY</span>
            <h3>Pre-University Course (PUC)</h3>
            <p>Pre-University education</p>
            <small>Add institution and completion year</small>
          </article>

          <article className="education-card">
            <GraduationCap />
            <span>SECONDARY SCHOOL</span>
            <h3>Class 10</h3>
            <p>Balmandir School</p>
            <small>Secondary education</small>
          </article>
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="section-wrap section" id="achievements">
        <SectionTitle
          eyebrow="06 / MILESTONES"
          title="Achievements & learning."
          text="A space for verified milestones, certificates, and recognitions."
        />

        <div className="achievement-box">
          <div className="achievement-icon">
            <Lightbulb size={25} />
          </div>

          <div>
            <h3>Growing through hands-on learning</h3>
            <p>
              Project work, collaborative activities, and continuous
              technical practice are important parts of my learning
              journey.
            </p>
            <small>
              Add certificate names, issuing organisations, dates,
              and awards you have actually received.
            </small>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section
        className="section-wrap section contact-section"
        id="contact"
      >
        <SectionTitle
          eyebrow="07 / CONTACT"
          title="Let's connect."
          text="Have an idea, opportunity, or project to discuss? Send me a message."
        />

        <div className="contact-grid">
          <div className="contact-info">
            <h3>I'd love to hear from you.</h3>

            <p>
              I'm open to connecting with fellow learners,
              collaborators, and people working on interesting ideas.
            </p>

            <a href="mailto:YOUR_EMAIL@example.com">
              <Mail /> YOUR_EMAIL@example.com
            </a>

            <a
              href="https://github.com/Ritiksha24"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub profile
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn profile
            </a>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Name"
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Message
              <textarea
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Tell me what's on your mind..."
                rows="4"
                required
              />
            </label>

            <button className="button" type="submit">
              Prepare message <ArrowUpRight size={16} />
            </button>

            {notice && (
              <p className="form-notice" role="status">
                {notice}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a className="logo" href="#home">
          R<span>.</span>
        </a>

        <p>Designed & built with curiosity by Ritiksha.</p>

        <span>© 2026 / ALL RIGHTS RESERVED</span>
      </footer>

    </main>
  );
}
