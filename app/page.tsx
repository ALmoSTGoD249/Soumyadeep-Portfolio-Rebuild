"use client";

import Image from "next/image";
import { useEffect, useState, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Radio, Cpu, Layers3, MapPin, Terminal as TerminalIcon } from "lucide-react";
import SystemStatus from "./components/system-status";
import MagneticButton from "./components/magnetic-button";
import CopyFeedback from "./components/copy-feedback";

const featured = [
  {
    id: "01", name: "LifeOps", type: "PERSONAL SERVICE MANAGEMENT", year: "2026",
    description: "A private, shared operations hub inspired by enterprise service management. Bringing incidents, requests, tasks, assets and everyday household workflows into one considered system.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    image: "/images/lifeopshome.png", className: "lifeops",
    href: "/projects/lifeops", action: "EXPLORE CASE STUDY"
  },
  {
    id: "02", name: "LifeTracker", type: "PERSONAL FINANCE & SHARED LIVING", year: "2026",
    description: "A personal and shared-life tracker for expenses, bills, budgets and the small financial decisions that make a household work. Designed around clarity, accountability and useful everyday workflows.",
    tags: ["JavaScript", "PostgreSQL", "Docker", "Product design"],
    image: "/images/lifetrackerhome.png", className: "lifetracker",
    href: "/projects/lifetracker", action: "EXPLORE CASE STUDY"
  },
  {
    id: "03", name: "RacingNewsNetwork", type: "MOTORSPORT MEDIA / SIM RACING", year: "IN DEVELOPMENT",
    description: "A motorsport destination in the making: race coverage, results and the wider racing conversation, alongside a home for my sim-racing team and its drivers.",
    tags: ["Motorsport", "Sim racing", "Media platform", "Community"],
    image: "/images/rnn-car.png", className: "rnn",
    href: "/projects/rnn", action: "EXPLORE CASE STUDY"
  }
];

const archive = [
  { name: "SongSift", category: "MUSIC RECOMMENDATION", description: "A music discovery and recommendation project exploring content-based ranking and machine-learning approaches.", image: "/images/songsift.png", href: "https://github.com/ALmoSTGoD249" },
  { name: "Hagrid", category: "AI / VOICE ASSISTANT", description: "An exploration of conversational AI and voice-assistant workflows.", image: "/images/hagrid.png", href: "https://github.com/ALmoSTGoD249" },
  { name: "Stock Price Prediction", category: "MACHINE LEARNING", description: "A learning project exploring time-series prediction with Python and TensorFlow.", image: "/images/stock-prediction.png", href: "https://github.com/ALmoSTGoD249/Stock_Price_Prediction" },
  { name: "Snake Game", category: "PYTHON / GAME DEVELOPMENT", description: "A classic arcade game built with Pygame.", image: "/images/snake-game.png", href: "https://github.com/ALmoSTGoD249/Snake-Game" }
];

const reveal: Variants = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: .42, ease: [0.16, 1, 0.3, 1] } } };

export default function Home() {
  const visibleFeatured = featured;

  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeTech, setActiveTech] = useState("Azure");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>(["SoumyadeepOS [Version 1.0]", "Type 'help' to explore this portfolio."]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalClearing, setTerminalClearing] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = (event: ReactPointerEvent<HTMLButtonElement> | React.MouseEvent<HTMLButtonElement>) => {
    const nav = navRef.current;
    if (nav) {
      const bounds = nav.getBoundingClientRect();
      const origin = event.detail === 0
        ? { x: bounds.width / 2, y: 0 }
        : { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      nav.style.setProperty("--menu-origin-x", `${origin.x}px`);
      nav.style.setProperty("--menu-origin-y", `${origin.y}px`);
    }
    setMenuOpen((open) => !open);
  };
  const technologies = [
    { name: "Azure", group: "CLOUD PLATFORM", detail: "Cloud platform operations, Azure fundamentals and infrastructure services. Current professional focus.", related: [] },
    { name: "DevOps", group: "DELIVERY & AUTOMATION", detail: "CI/CD concepts, deployment workflows, operational automation and repeatable delivery practices.", related: [] },
    { name: "Docker", group: "CONTAINERS", detail: "Containerising personal applications and operating multi-service environments with Docker Compose.", related: [{ name: "LifeOps", href: "/projects/lifeops" }, { name: "LifeTracker", href: "/projects/lifetracker" }, { name: "Home Lab", href: "/projects/homelab" }] },
    { name: "Linux", group: "SYSTEMS", detail: "Ubuntu Server administration, service management, networking and self-hosted workloads.", related: [{ name: "Home Lab", href: "/projects/homelab" }] },
    { name: "Python", group: "DEVELOPMENT", detail: "Scripting, application development and machine-learning experimentation.", related: [{ name: "LifeOps", href: "/projects/lifeops" }] },
    { name: "Agentic AI", group: "AI SOLUTIONS", detail: "Exploring agentic workflows and AI-assisted solution development.", related: [] },
    { name: "React", group: "FRONTEND", detail: "Building interactive interfaces and product experiences with React and TypeScript.", related: [{ name: "LifeOps", href: "/projects/lifeops" }] },
    { name: "PostgreSQL", group: "DATA", detail: "Relational data modelling and persistence for personal application projects.", related: [{ name: "LifeOps", href: "/projects/lifeops" }, { name: "LifeTracker", href: "/projects/lifetracker" }] },
    { name: "FastAPI", group: "BACKEND ENGINEERING", detail: "Building Python APIs with structured routing, request validation and service-layer organisation.", related: [{ name: "LifeOps", href: "/projects/lifeops" }, { name: "LifeTracker", href: "/projects/lifetracker" }] },
    { name: "Git", group: "VERSION CONTROL", detail: "Tracking application changes, maintaining project history and collaborating through Git-based workflows.", related: [] }
  ];
  const runTerminalCommand = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    const responses: Record<string, string> = {
      help: "Available: about · projects · stack · experience · contact · clear",
      about: "Soumyadeep Maity — software, cloud and systems enthusiast based in Kolkata, India.",
      projects: "Featured: LifeOps · LifeTracker · RacingNewsNetwork. Scroll to Selected Work for details.",
      stack: "Azure · DevOps · Docker · Linux · Python · React · FastAPI · PostgreSQL · Agentic AI · Git",
      experience: "Tata Consultancy Services — Associate System Engineer. Functional focus: Azure DevOps, Cloud Platform Engineering and Agentic AI Solution Development.",
      contact: "Email: soumadeepmaity2@gmail.com · LinkedIn: linkedin.com/in/soumyadeep-maity-3913101b4",
      clear: "__CLEAR__"
    };
    const response = responses[command] ?? `Command not found: ${command}. Type 'help' to see available commands.`;
    setTerminalHistory((history) => command === "clear" ? ["Terminal cleared. Type 'help' to continue."] : [...history, `visitor@portfolio:~$ ${command}`, response]);
    setTerminalInput("");
  };

  const submitTerminalCommand = (raw: string) => {
    if (!raw.trim()) {
      runTerminalCommand(raw);
      return;
    }
    setTerminalClearing(true);
    window.setTimeout(() => {
      runTerminalCommand(raw);
      setTerminalClearing(false);
    }, 150);
  };

  const moveHeroParallax = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const hero = event.currentTarget;
    hero.style.setProperty("--hero-x", `${x * 20}px`);
    hero.style.setProperty("--hero-y", `${y * 20}px`);
    hero.style.setProperty("--hero-tilt-x", `${x * 3}deg`);
    hero.style.setProperty("--hero-tilt-y", `${y * 2.5}deg`);
    hero.style.setProperty("--hero-depth", `${Math.abs(x) + Math.abs(y)}px`);
  };

  const resetHeroParallax = (event: ReactPointerEvent<HTMLElement>) => {
    const hero = event.currentTarget;
    hero.style.setProperty("--hero-x", "0px");
    hero.style.setProperty("--hero-y", "0px");
    hero.style.setProperty("--hero-tilt-x", "0deg");
    hero.style.setProperty("--hero-tilt-y", "0deg");
    hero.style.setProperty("--hero-depth", "0px");
  };

  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${progress * 100}%`);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".manifesto-text, .section-heading, .dark-inner > p, .about-grid, .experience-grid, .capability, .archive-head, .footer-top, footer h2, .project-meta > span:first-child, .capability > span"
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      const isNumber = element.matches(".project-meta > span:first-child, .capability > span");
      element.style.setProperty("--reveal-delay", `${isNumber ? Math.min(index % 3, 2) * 110 : Math.min(index % 3, 2) * 90}ms`);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("soumadeepmaity2@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = "mailto:soumadeepmaity2@gmail.com";
    }
  };

  return (
    <main id="main-content">
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>
       <div className="topline"><span>SM<span className="topline-dot">.</span></span><span>KOLKATA, INDIA <i /> OPEN TO CLOUD / PLATFORM ROLES NOW</span><a className="topline-contact" href="mailto:soumadeepmaity2@gmail.com">CONTACT <ArrowUpRight size={12}/></a><button className="menu-toggle" type="button" onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="primary-nav"><AnimatePresence mode="wait" initial={false}><motion.span className="menu-icon" key={menuOpen ? "close" : "menu"} initial={{ opacity: 0, rotate: menuOpen ? -35 : 35, scale: .9, filter: "blur(2px)" }} animate={{ opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, rotate: menuOpen ? 35 : -35, scale: .9, filter: "blur(2px)" }} transition={{ duration: .14, ease: [0.22, 1, 0.36, 1] }}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</motion.span></AnimatePresence></button></div>
      <nav ref={navRef} id="primary-nav" className={menuOpen ? "nav open" : "nav"}>
        <a className="wordmark" href="#top" onClick={closeMenu}>Soumyadeep Maity<span>®</span></a>
        <div className="navlinks">
          <a href="#work" onClick={closeMenu}>WORK <span>01</span></a>
          <a href="#experience" onClick={closeMenu}>EXPERIENCE <span>02</span></a>
          <a href="#about" onClick={closeMenu}>ABOUT <span>03</span></a>
          <a href="#contact" onClick={closeMenu}>CONTACT <span>04</span></a>
        </div>
        <MagneticButton className="nav-cta" href="mailto:soumadeepmaity2@gmail.com" strength={5} maxTilt={3}>LET’S TALK <ArrowUpRight size={14}/></MagneticButton>
      </nav>

      <section className="hero" id="top" onPointerMove={moveHeroParallax} onPointerLeave={resetHeroParallax}>
        <div className="hero-orbit hero-orbit-one" aria-hidden="true"/><div className="hero-orbit hero-orbit-two" aria-hidden="true"/>
        <div className="hero-kicker"><span className="eyebrow-line"/> SOFTWARE · CLOUD · SYSTEMS · CURIOSITY</div>
        <div className="hero-title-wrap">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, ease: [0.16, 1, 0.3, 1] }}>
             Cloud systems<br/>built to <em>work.</em>
          </motion.h1>
          <motion.div className="hero-index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>
            <span className="role-rotator">AZURE DEVOPS &amp; CLOUD PLATFORM</span><span>SOFTWARE · SYSTEMS · AUTOMATION</span><span>ENGINEER BY TRADE. BUILDER BY NATURE.</span>
          </motion.div>
        </div>
        <div className="hero-bottom">
          <div className="hero-intro"><p>I’m Soumyadeep, an Associate System Engineer at TCS focused on Azure DevOps, cloud platforms and building useful software end to end.</p><div className="hero-actions"><MagneticButton className="hero-primary" href="#work" strength={7} maxTilt={4}>VIEW WORK <ArrowDownRight size={16}/></MagneticButton><MagneticButton className="hero-secondary" href="/Soumyadeep-Maity-CV.pdf" target="_blank" rel="noreferrer" strength={7} maxTilt={4}>DOWNLOAD CV <ArrowUpRight size={15}/></MagneticButton></div></div>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={22}/></a>
          <span className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></span>
        </div>
        <div className="hero-proof"><span><strong>TCS</strong> ASSOCIATE SYSTEM ENGINEER</span><span><strong>AZURE</strong> DEVOPS &amp; CLOUD PLATFORM</span><span><strong>HOMELAB</strong> SELF-HOSTED SERVICES</span></div>
        <div className="hero-number">01 <span>—</span> 04</div>
      </section>

      <section className="manifesto">
        <div className="section-label"><span>01 / THE APPROACH</span><span>THOUGHTFUL BY DESIGN</span></div>
        <p className="manifesto-text">I like the space where <em>software meets infrastructure.</em> Building, breaking, learning, and making technology feel a little more human.</p>
        <div className="manifesto-foot"><span>FROM AN IDEA TO SOMETHING REAL.</span><span>SCROLL TO SEE WHAT I’VE BEEN BUILDING ↘</span></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div><span className="eyebrow">02 / SELECTED WORK</span><h2>Things in<br/><em>the making.</em></h2></div>
          <p>A selection of products and experiments shaped by curiosity, practical problems and a desire to build better systems.</p>
        </div>
        <div className="projects editorial-project-grid">
          {visibleFeatured.map((project, i) => (
            <motion.article
              className={`project ${project.className}`}
              key={project.id}
              transition={{ duration: .42, ease: [0.16, 1, 0.3, 1] }}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: .16 }}
            >
              <div className="project-meta"><span>{project.id} / 03</span><span>{project.type}</span><span>{project.year}</span></div>
              <div className="project-visual">
                <Image src={project.image} alt={`${project.name} project preview`} fill priority={i === 0} sizes="(max-width: 800px) 100vw, 90vw" />
                {project.className === "rnn" && <div className="rnn-stamp"><span>RNN</span><small>RACING NEWS NETWORK<br/>SIM RACING DIVISION</small></div>}
              </div>
              {i === 0 && (
                <div className="project-duration" aria-hidden="true">
                  <span key={project.id} />
                </div>
              )}
              <div className="project-info">
                <div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <a href={project.href} className="project-action">{project.action} <ArrowUpRight size={15}/></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="dark-interlude">
        <div className="dark-inner">
          <span className="eyebrow">A LITTLE ABOUT HOW I THINK</span>
          <p className="quote-copy">Good engineering is invisible when it works. <em>Great engineering</em> makes the complicated feel simple.</p>
          <div className="dark-bottom"><span>RELIABILITY / CRAFT / CONTINUOUS LEARNING</span><span>03 — THE PRACTICE</span></div>
        </div>
      </section>

      <section className="system-status-section" id="system-status">
        <div className="section-label"><span>03 / LIVE INFRASTRUCTURE</span><span>HOME LAB · SERVICE HEALTH</span></div>
        <div className="system-status-heading">
          <div><span className="eyebrow">RUNNING BEHIND THE SCENES</span><h2>Not just built.<br/><em>Actually running.</em></h2></div>
          <p>A live read-only view of selected services running on my home infrastructure. Availability is checked by the portfolio server and refreshed automatically.</p>
        </div>
        <SystemStatus />
      </section>

      <section className="about-section" id="about">
          <div className="section-label"><span>04 / A BIT ABOUT ME</span><span>THE PERSON BEHIND THE BUILDS</span></div>
        <div className="about-grid">
          <div className="portrait-wrap"><Image src="/images/profile.jpg" alt="Portrait of Soumyadeep Maity" fill sizes="(max-width: 800px) 100vw, 38vw"/><span className="portrait-caption">KOLKATA, INDIA · 2026</span></div>
          <div className="about-copy">
            <span className="eyebrow">HELLO, I’M SOUMYADEEP.</span>
            <h2>Curious about<br/><em>what’s possible.</em></h2>
            <p>I’m a technology professional based in Kolkata, India, with a background in Computer Science and Business Systems. My interests span software development, cloud infrastructure, automation and the systems that keep applications running.</p>
            <p>Outside the day-to-day, I build personal products, experiment with self-hosted infrastructure and spend time around motorsport and sim racing. I enjoy understanding how things fit together — and making them work better.</p>
            <a className="text-link" href="/Soumyadeep-Maity-CV.pdf" target="_blank">VIEW CURRICULUM VITAE <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-label"><span>05 / PROFESSIONAL EXPERIENCE</span><span>CAREER & CREDENTIALS</span></div>
        <div className="experience-grid">
          <div className="experience-main">
            <span className="eyebrow">CURRENT ROLE · KOLKATA, INDIA</span>
            <h2>Tata Consultancy<br/><em>Services.</em></h2>
            <div className="experience-role">
              <div><h3>Azure DevOps &amp; Cloud Platform Engineer</h3><p>Agentic AI Solution Developer · Associate System Engineer (TCS designation)</p><p>December 2025 — Present</p></div>
              <span className="experience-status">CURRENT</span>
            </div>
          </div>
          <div className="experience-aside">
            <div className="career-block">
              <span className="eyebrow">TOP SKILLS</span>
              <div className="career-tags"><span>Azure DevOps</span><span>Cloud Platform Engineering</span><span>Agentic AI Solution Development</span></div>
            </div>
            <div className="career-block">
              <span className="eyebrow">CERTIFICATIONS</span>
              <ul>
                <li>Claude Certified Architect — Foundation</li>
                <li>Claude Certified Developer — Foundation</li>
                <li>Google Project Management Professional Certificate (v2)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="explorer-section" id="explore">
        <div className="section-label"><span>06 / INTERACTIVE TOOLKIT</span><span>SELECT A TECHNOLOGY</span></div>
        <div className="explorer-grid">
          <div className="tech-constellation" aria-label="Interactive technology constellation">
            <div className="constellation-lines" aria-hidden="true"/>
            {technologies.map((tech, index) => {
              // Ten nodes keep fixed 36-degree phase spacing across three tracks.
              // A shared angular velocity prevents tracks from drifting into collisions.
              const track = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0][index];
              const angle = index * 36;
              const duration = 60;
              const orbitStyle = {
                "--orbit-duration": `${duration}s`,
                "--orbit-delay": `${-(angle / 360) * duration}s`,
                "--static-angle": `${angle}deg`,
                "--counter-angle": `${-angle}deg`,
              } as unknown as CSSProperties;
              return (
                <div className={`tech-orbit-item track-${track}`} style={orbitStyle} key={tech.name}>
                  <button
                    className={`tech-node ${activeTech === tech.name ? "active" : ""}`}
                    onClick={() => setActiveTech(tech.name)}
                    aria-pressed={activeTech === tech.name}
                  >
                    {activeTech === tech.name && <motion.span className="tech-selection-pill" layoutId="tech-selection-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} aria-hidden="true" />}
                    <span className="tech-node-label">{tech.name}</span>
                  </button>
                </div>
              );
            })}
            <span className="constellation-core">SM<span>.</span></span>
          </div>
          <div className="tech-detail" aria-live="polite">
            <span className="eyebrow">{technologies.find((tech) => tech.name === activeTech)?.group}</span>
            <h2>{activeTech}<em>.</em></h2>
            <p>{technologies.find((tech) => tech.name === activeTech)?.detail}</p>
            {(technologies.find((tech) => tech.name === activeTech)?.related?.length ?? 0) > 0 && <div className="tech-related"><span>IN PROJECTS</span>{technologies.find((tech) => tech.name === activeTech)?.related?.map((project) => <a href={project.href} key={project.name}>{project.name} <ArrowUpRight size={12}/></a>)}</div>}
            <span className="detail-prompt">SELECT ANOTHER NODE TO EXPLORE ↗</span>
          </div>
        </div>
      </section>

      <section className="terminal-section">
        <div className="section-label"><span>07 / A LITTLE EXPERIMENT</span><span>COMMAND LINE INTERFACE</span></div>
        <div className="terminal-card">
          <div className="terminal-top"><div><i/><i/><i/></div><span><TerminalIcon size={13}/> SOUMYADEEP@PORTFOLIO:~</span><button onClick={() => setTerminalOpen(!terminalOpen)} aria-expanded={terminalOpen}>{terminalOpen ? "MINIMISE" : "OPEN TERMINAL"}</button></div>
          {terminalOpen && <div className="terminal-body"><div className="terminal-output" aria-live="polite">{terminalHistory.map((line, index) => <p key={`${index}-${line}`} className={line.startsWith("visitor@") ? "terminal-command" : ""}>{line}</p>)}</div><form className="terminal-form" aria-busy={terminalClearing} onSubmit={(event) => { event.preventDefault(); submitTerminalCommand(terminalInput); }}><label htmlFor="terminal-command">visitor@portfolio:~$</label><input id="terminal-command" className={terminalClearing ? "terminal-input-dissolve" : undefined} value={terminalInput} onChange={(event) => setTerminalInput(event.target.value)} readOnly={terminalClearing} autoComplete="off" spellCheck={false} placeholder="type help and press enter"/><button type="submit" aria-label="Run terminal command" disabled={terminalClearing}><ArrowUpRight size={16}/></button></form></div>}
          {!terminalOpen && <button className="terminal-launch" onClick={() => setTerminalOpen(true)}>Open the interactive terminal <ArrowUpRight size={16}/></button>}
        </div>
      </section>

      <section className="capabilities">
        <div className="section-label"><span>08 / THE TOOLKIT</span><span>AREAS I WORK IN</span></div>
        <div className="capability-grid">
          <div className="capability"><Cpu/><span>01</span><h3>Software<br/>Engineering</h3><p>Building web applications, APIs and practical tools with an eye for usability and maintainability.</p><small>PYTHON · JAVASCRIPT · REACT · SQL</small></div>
          <div className="capability"><Layers3/><span>02</span><h3>Cloud &<br/>Infrastructure</h3><p>Working with cloud platforms, operating systems, containers, networking and service reliability.</p><small>AZURE · LINUX · WINDOWS · DOCKER</small></div>
          <div className="capability"><Radio/><span>03</span><h3>Systems &<br/>Automation</h3><p>Connecting services, reducing repetitive work and building systems that are easier to operate.</p><small>MONITORING · CI/CD · AUTOMATION</small></div>
        </div>
        <div className="homelab-promo">
          <div><span>INFRASTRUCTURE / FIELD NOTES</span><h3>Curious about what runs<br/><em>behind the applications?</em></h3></div>
          <a href="/projects/homelab">EXPLORE THE HOME LAB <ArrowUpRight size={15}/></a>
        </div>
      </section>

      <section className="archive-section" id="archive">
         <div className="archive-head"><div><span className="eyebrow">09 / THE ARCHIVE</span><h2>Earlier <em>experiments.</em></h2></div><button className="archive-toggle" onClick={() => setArchiveOpen(!archiveOpen)} aria-expanded={archiveOpen}><AnimatePresence mode="wait" initial={false}><motion.span className="archive-toggle-label" aria-live="polite" key={archiveOpen ? "close" : "open"} initial={{ opacity: 0, y: 3, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -3, filter: "blur(2px)" }} transition={{ duration: .12, ease: [0.16, 1, 0.3, 1] }}>{archiveOpen ? "CLOSE ARCHIVE" : "EXPLORE ARCHIVE"}</motion.span></AnimatePresence><ArrowDownRight size={15}/></button></div>
        <AnimatePresence initial={false}>
           {archiveOpen && <motion.div id="archive-grid" className="archive-grid" initial={{ opacity: 0, y: 9, scale: .99, clipPath: "inset(0 0 100% 0 round 10px)" }} animate={{ opacity: 1, y: 0, scale: 1, clipPath: "inset(0 0 0% 0 round 0px)" }} exit={{ opacity: 0, y: -5, scale: .995, clipPath: "inset(0 0 100% 0 round 10px)" }} transition={{ duration: .3, ease: [0.16, 1, 0.3, 1] }}>
           {archive.map((item, index) => <motion.a className="archive-card" href={item.href} target="_blank" rel="noreferrer" key={item.name} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: .2, delay: index * .035, ease: "easeOut" }}><div className="archive-image"><Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 100vw, 25vw"/></div><div className="archive-card-meta"><span>{item.category}</span><ArrowUpRight size={14}/></div><h3>{item.name}</h3><p>{item.description}</p></motion.a>)}
        </motion.div>}
        </AnimatePresence>
      </section>

      <footer id="contact">
        <div className="footer-top"><span className="eyebrow">10 / HAVE SOMETHING IN MIND?</span><span className="footer-location"><MapPin size={13}/> KOLKATA, INDIA</span></div>
        <h2>Let’s make<br/><em>it happen.</em></h2>
        <div className="contact-actions"><a className="email-link" href="mailto:soumadeepmaity2@gmail.com">soumadeepmaity2@gmail.com <ArrowUpRight size={18}/></a><button className="copy-email" onClick={copyEmail}>{emailCopied ? "EMAIL COPIED ✓" : "COPY EMAIL +"}</button></div>
        <CopyFeedback active={emailCopied} />
        <div className="footer-bottom"><a className="wordmark" href="#top">Soumyadeep Maity<span>®</span></a><div className="socials"><a href="https://github.com/ALmoSTGoD249" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href="https://www.linkedin.com/in/soumyadeep-maity-3913101b4/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a><a href="mailto:soumadeepmaity2@gmail.com"><Mail size={16}/> EMAIL</a></div><span>© 2026 SOUMYADEEP MAITY</span></div>
      </footer>
    </main>
  );
}
