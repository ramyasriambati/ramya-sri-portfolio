import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, BriefcaseBusiness, GraduationCap, Award, Terminal, ExternalLink,
  Database, ShieldCheck, Layers3, Sparkles, CheckCircle2
} from "lucide-react";
import "./styles.css";

const github = "https://github.com/ramyasriambati";
const projects = [
  {
    number: "01", title: "DatePe — Profile Analyzer", type: "Computer Vision",
    description: "A computer vision-based profile photo analyzer designed to score photo quality and compare three profile photos.",
    stack: ["JavaScript", "Computer Vision", "Image Analysis"],
    detail: "The project focuses on evaluating profile-photo quality and helping users compare photo options. See the repository README for the implementation details.",
    url: `${github}/DatePe_Profile_Analyzer`, icon: Sparkles, color: "violet"
  },
  {
    number: "02", title: "Password Strength Checker", type: "Cybersecurity",
    description: "A Python desktop application for password strength evaluation, breach detection and practical security recommendations.",
    stack: ["Python", "Tkinter", "Regex", "Hashing", "HIBP API"],
    detail: "Uses password complexity checks and a breach-checking API workflow. Avoid entering real passwords into demo or test environments.",
    url: `${github}/Password-Strength-Checker`, icon: ShieldCheck, color: "blue"
  },
  {
    number: "03", title: "CineSnap — Movie Ticket Booking", type: "Java Application",
    description: "A console-based movie ticket booking system with registration, login, multilingual movie selection and ticket categories.",
    stack: ["Core Java", "OOP", "Console Application"],
    detail: "Demonstrates object-oriented programming concepts through a movie selection and ticket price calculation workflow.",
    url: `${github}/CineSnap-Movie-Ticket-Booking`, icon: Layers3, color: "orange"
  },
  {
    number: "04", title: "Fingerprint Liveness Detection", type: "AI / Computer Vision",
    description: "A CNN-based fingerprint liveness detection prototype built to distinguish live and spoof fingerprint samples.",
    stack: ["Python", "Keras", "CNN", "OpenCV", "Tkinter"],
    detail: "An academic prototype featuring image preprocessing, model-based prediction and a graphical interface. Refer to the repository for setup and evaluation details.",
    url: `${github}/Fingerprint-Liveness-Detection`, icon: ShieldCheck, color: "pink"
  },
  {
    number: "05", title: "Employee Asset Request System", type: "ERP Workflow",
    description: "An Odoo 19 asset management workflow covering employee requests, approvals, assignments and returns.",
    stack: ["Odoo 19", "ERP", "Inventory", "Purchase", "HR"],
    detail: "The project is described in the resume. Add a public repository or live demo link here if you decide to publish its source.",
    url: null, icon: BriefcaseBusiness, color: "green"
  }
];

const skillGroups = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "JavaScript (Basics)", "SQL", "HTML", "CSS"] },
  { title: "Testing & QA", icon: ShieldCheck, items: ["Manual Testing", "Functional Testing", "Test Case Design", "Defect Reporting", "Workflow Validation"] },
  { title: "ERP & Odoo", icon: Layers3, items: ["Odoo 19", "Sales", "Purchase", "Inventory", "Accounting", "HR"] },
  { title: "Database & Tools", icon: Database, items: ["MySQL", "PostgreSQL (Learning)", "Git", "GitHub", "Excel", "Tableau", "Power BI"] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
  const elements = document.querySelectorAll(
    ".section-block, .project-card, .skill-card, .education-card, .timeline-content, .contact-inner"
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);
  const closeMenu = () => setMenuOpen(false);
  const nav = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">R</span><span>ramya<span className="brand-dot">.</span></span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <h1>Hi, I'm <span className="gradient-text">Ramya Sri.</span><br/>I build, test & improve<br/><span className="muted-heading">digital experiences.</span></h1>
            <p className="hero-lead">Computer Science graduate with hands-on traineeship experience in software testing and Odoo ERP workflows. Interested in building reliable, useful software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="/Ramya-Sri-Resume.pdf" download><Download size={16}/> Download resume</a>
            </div>
            <div className="social-row">
              <a href={github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="https://www.linkedin.com/in/ramyasri-ambati-b2531a270" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href="mailto:ramyasriambati27@gmail.com"><Mail size={17}/> Email</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div>
            <div className="profile-card">
              <div className="profile-card-top"><span>PORTFOLIO / 2026</span><span className="tiny-live">● AVAILABLE</span></div>
              <div className="avatar">RS</div>
              <h2>Ramya Sri</h2><p>Software Engineer · QA · Odoo ERP</p>
              <div className="profile-divider"></div>
              <div className="profile-stats"><div><strong>04+</strong><span>Public projects</span></div><div><strong>06 mo</strong><span>Traineeship</span></div><div><strong>86%</strong><span>B.Tech</span></div></div>
              <div className="floating-chip chip-code"><Code2 size={16}/> Java · Python</div>
              <div className="floating-chip chip-check"><CheckCircle2 size={16}/> Quality-minded</div>
            </div>
            <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE <ArrowDown size={13}/></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-heading-row"><h2>Curious by nature.<br/><span className="gradient-text">Careful by craft.</span></h2><p className="section-intro">I enjoy understanding how applications work, finding where they can improve, and turning ideas into practical solutions.</p></div>
          <div className="about-grid">
            <div className="about-note"><span className="quote-mark">“</span><p>My approach combines a developer's curiosity with a tester's attention to detail.</p><span className="note-caption">A little about how I work</span></div>
            <div className="about-text"><p>I'm a Computer Science and Engineering graduate from Bapatla Women's Engineering College. During my six-month traineeship at Aarav Solutions, I worked with Odoo ERP applications and business workflows, gaining experience in functional testing, test case execution, defect reporting and documentation.</p><p>My interests span software engineering, quality assurance, ERP systems and application support. I like learning new tools and understanding the real-world problems behind the software.</p><div className="about-tags"><span>Problem solving</span><span>Continuous learning</span><span>Team collaboration</span></div></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Skills I bring<br/><span className="gradient-text">to the table.</span></h2><p className="section-intro">A practical foundation across programming, testing, ERP workflows and data tools — with more always in progress.</p></div>
          <div className="skills-grid">{skillGroups.map((group, i) => {const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>})}</div>
          <p className="learning-note"><Sparkles size={15}/> Currently learning: Odoo ORM, XML, OWL, security rules, reports, module structure and PostgreSQL.</p>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-kicker">03 / EXPERIENCE</div><div className="section-heading-row"><h2>Where I've<br/><span className="gradient-text">been learning.</span></h2><p className="section-intro">Real workflows, real test cases, and a closer look at how business applications operate.</p></div>
          <div className="timeline"><div className="timeline-line"></div><div className="timeline-item"><div className="timeline-dot"></div><div className="timeline-date">JUNE 2026 — DECEMBER 2026</div><div className="timeline-content"><div className="timeline-title"><div><h3>Trainee Engineer</h3><p>Aarav Solutions <span>· Remote</span></p></div><span className="work-tag">TRAINEESHIP</span></div><ul><li>Performed functional and end-to-end testing of Odoo ERP applications and business workflows.</li><li>Prepared and executed test cases, identified defects, documented results and collaborated with developers on issue resolution.</li><li>Validated workflows across Sales, Purchase, Inventory, Accounting, HR and WhatsApp automation.</li></ul></div></div></div>
          <p className="date-note">Experience dates are shown as listed in the resume. Update this section if your traineeship status or dates change.</p>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-kicker">04 / SELECTED WORK</div><div className="section-heading-row"><h2>Things I've<br/><span className="gradient-text">worked on.</span></h2><p className="section-intro">A mix of computer vision, cybersecurity, Java development and ERP workflow projects.</p></div>
          <div className="projects-grid">{projects.map((project) => {const Icon = project.icon; return <article className="project-card" key={project.number}><div className="project-top"><span className={`project-icon ${project.color}`}><Icon size={21}/></span><span className="project-number">{project.number} / 0{projects.length}</span></div><div className="project-type">{project.type}</div><h3>{project.title}</h3><p className="project-description">{project.description}</p><p className="project-detail">{project.detail}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-link">{project.url ? <a href={project.url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a> : <span className="resume-project">Listed in resume · Repository link not provided</span>}</div></article>})}</div>
          <div className="github-banner"><div><Github size={23}/><div><strong>More code & experiments</strong><span>Explore my public repositories on GitHub.</span></div></div><a href={github} target="_blank" rel="noreferrer">Visit GitHub <ExternalLink size={15}/></a></div>
        </section>

        <section className="section-wrap section-block" id="education">
          <div className="section-kicker">05 / EDUCATION & RECOGNITION</div><div className="section-heading-row"><h2>The foundation<br/><span className="gradient-text">behind the work.</span></h2><p className="section-intro">My academic journey and learning milestones.</p></div>
          <div className="education-grid"><article className="education-card"><GraduationCap size={22}/><span className="edu-year">2021 — 2025</span><h3>B.Tech · Computer Science and Engineering</h3><p>Bapatla Women's Engineering College, Andhra Pradesh</p><strong>86%</strong></article><article className="education-card"><GraduationCap size={22}/><span className="edu-year">2019 — 2021</span><h3>Intermediate · MPC</h3><p>Sri Gayatri Junior College</p><strong>92%</strong></article><article className="education-card"><GraduationCap size={22}/><span className="edu-year">2018 — 2019</span><h3>SSC</h3><p>Scholars E.M. High School</p><strong>97%</strong></article></div>
          <div className="certifications"><div className="cert-heading"><Award size={20}/><h3>Certifications & Workshop</h3></div><div className="cert-list"><div><span>Deloitte Data Analytics Job Simulation</span><small>2025</small></div><div><span>IBM AI Fundamentals</span><small>2024</small></div><div><span>Ethical Hacking and Cyber Security — Supraja Technologies</span><small>2023</small></div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">06 / GET IN TOUCH</div><h2>Have a role or project<br/>in <span className="gradient-text">mind?</span></h2><p>I'm interested in entry-level opportunities in software engineering, QA and application support. Let's connect.</p><a className="button button-primary contact-button" href="mailto:ramyasriambati27@gmail.com">Say hello <ArrowUpRight size={17}/></a><div className="contact-details"><a href="mailto:ramyasriambati27@gmail.com"><Mail size={16}/> ramyasriambati27@gmail.com</a><a href="tel:+917893049657">+91 7893049657</a><a href="https://www.linkedin.com/in/ramyasri-ambati-b2531a270" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a></div></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">R</span><span>ramya<span className="brand-dot">.</span></span></a><span>Designed & built with care · © 2026 Ramya Sri</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);