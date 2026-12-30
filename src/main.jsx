import React from "react";
import { createRoot } from "react-dom/client";
import { Mail, ArrowUpRight, Code2, Database, Server, Sparkles } from "lucide-react";
import "./styles.css";

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const skills = [
  {title:"Frontend", icon:Code2, items:["React.js","JavaScript","HTML5","CSS3","Tailwind CSS"]},
  {title:"Backend", icon:Server, items:["Java","Spring Boot","REST APIs","Spring Security","JWT"]},
  {title:"Database & Tools", icon:Database, items:["MySQL","PostgreSQL","Git","GitHub","Postman"]}
];
const projects = [
  {num:"01", name:"ArvaDoc", type:"Clinic Management SaaS", desc:"A clinic workflow platform concept with patient management, appointments, and AI-assisted clinical documentation.", stack:["React","Spring Boot","Python"], link:"#"},
  {num:"02", name:"CodingBoss", type:"Learning & Dashboard Platform", desc:"A role-based platform with dashboards and trainer slot booking workflows for users, trainers, and vendors.", stack:["React","Spring Boot","MySQL"], link:"#"},
  {num:"03", name:"PUBS Chatbot", type:"Location-based Chatbot", desc:"A conversational experience to help users discover pubs and restaurants through location-oriented queries.", stack:["React","Spring Boot","REST API"], link:"#"}
];
function App(){
  return <div className="app">
    <header className="nav wrap"><a className="brand" href="#home">AR<span>.</span></a><nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a></nav><a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a></header>
    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy"><div className="availability"><span className="pulse"/> AVAILABLE FOR OPPORTUNITIES</div><p className="eyebrow">JAVA FULL STACK DEVELOPER</p><h1>Building digital<br/>products with <span>purpose.</span></h1><p className="intro">Hi, I’m <b>Arunkumar S</b> — a software developer crafting reliable backend systems and clean, thoughtful user experiences.</p><div className="hero-actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn secondary" href="#contact"><Mail size={17}/> Get in touch</a></div><div className="socials"><a href="https://github.com/" aria-label="GitHub"><GithubIcon/></a><a href="https://linkedin.com/" aria-label="LinkedIn"><LinkedinIcon/></a><a href="mailto:hello@example.com" aria-label="Email"><Mail/></a><span className="social-note">Chennai, India · Open to work</span></div></div>
        <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="glow"/><div className="code-card"><div className="card-top"><span/><span/><span/><small>developer.java</small></div><div className="code"><p><i>public class</i> <b>Developer</b> {"{"}</p><p className="indent"><i>String</i> role = <em>"Full Stack"</em>;</p><p className="indent"><i>String</i> focus = <em>"Building"</em>;</p><p className="indent"><i>boolean</i> curious = <strong>true</strong>;</p><br/><p className="indent"><i>void</i> <b>create()</b> {"{"}</p><p className="indent2">learn();</p><p className="indent2">build();</p><p className="indent2">iterate();</p><p className="indent">{"}"}</p><p>{"}"}</p></div><div className="code-foot"><Sparkles size={13}/> Turning ideas into software</div></div><div className="float-tag tag-java">☕ Java</div><div className="float-tag tag-react">⚛ React</div><div className="float-tag tag-spring">✦ Spring Boot</div></div>
      </section>
      <div className="ticker"><div>JAVA <span>✳</span> SPRING BOOT <span>✳</span> REACT.JS <span>✳</span> REST API <span>✳</span> MYSQL <span>✳</span> JAVA <span>✳</span> SPRING BOOT <span>✳</span> REACT.JS <span>✳</span></div></div>
      <section className="section wrap" id="about"><div className="section-label">01 / ABOUT ME</div><div className="about-grid"><h2>Curious by nature.<br/><span>Developer by craft.</span></h2><div><p className="section-desc">I’m a Java Full Stack Developer who enjoys turning complex problems into simple, useful solutions. I work across the stack—from designing REST APIs with Spring Boot to building responsive interfaces with React.</p><p className="section-desc muted">I value clean code, continuous learning, and building products that make a meaningful difference. Always exploring, always improving.</p><div className="stats"><div><b>1.6<span>+</span></b><small>Years experience*</small></div><div><b>3<span>+</span></b><small>Projects built</small></div><div><b>Full</b><small>Stack mindset</small></div></div></div></div></section>
      <section className="section skills-section" id="skills"><div className="wrap"><div className="section-label">02 / TOOLKIT</div><div className="section-head"><h2>Skills & <span>technologies</span></h2><p>Tools I use to bring ideas to life.</p></div><div className="skill-grid">{skills.map(s=><article className="skill-card" key={s.title}><div className="skill-icon"><s.icon size={21}/></div><h3>{s.title}</h3><div className="chips">{s.items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></div></section>
      <section className="section wrap" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-head"><h2>Projects with <span>purpose.</span></h2><p>A selection of things I’ve been building.</p></div><div className="projects">{projects.map(p=><article className="project" key={p.num}><div className="project-num">{p.num}</div><div className="project-content"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="chips">{p.stack.map(x=><span key={x}>{x}</span>)}</div></div><a className="project-link" href={p.link} aria-label={"View "+p.name}><ArrowUpRight/></a></article>)}</div></section>
      <section className="section experience-section" id="experience"><div className="wrap"><div className="section-label">04 / EXPERIENCE</div><div className="section-head"><h2>Where I’ve <span>grown.</span></h2></div><div className="timeline"><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-meta">MAY 2026 — PRESENT · CHENNAI</div><h3>Associate Software Engineer</h3><p className="company">Current Company</p><p>Developing and maintaining software applications with Java-based technologies. Collaborating with the team to deliver features and improve product quality.</p></div><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-meta">OCT 2024 — APR 2026</div><h3>Software Developer</h3><p className="company">Thiran360AI</p><p>Worked on full-stack development using React.js, Spring Boot, and Java, contributing to APIs and user-facing features.</p></div><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-meta">MAR 2024 — SEP 2024</div><h3>Junior Software Engineer</h3><p className="company">Shanruck Technologies</p><p>Built foundational software development experience and worked on web application tasks.</p></div></div></div></section>
      <section className="contact wrap" id="contact"><div className="contact-glow"/><div className="section-label">05 / GET IN TOUCH</div><h2>Have an idea?<br/><span>Let’s build it.</span></h2><p>Looking for a developer, want to collaborate, or just say hello? My inbox is open.</p><a className="btn primary" href="mailto:hello@example.com">Say hello <ArrowUpRight size={17}/></a><div className="contact-social"><a href="https://github.com/">GitHub</a><a href="https://linkedin.com/">LinkedIn</a><a href="mailto:hello@example.com">Email</a></div></section>
    </main><footer className="footer wrap"><a className="brand" href="#home">AR<span>.</span></a><p>Designed & built with care by Arunkumar S.</p><a href="#home">Back to top ↑</a></footer>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);