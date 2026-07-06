import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import {
  FiDownload, FiMail, FiPhone, FiMapPin, FiArrowUp, FiSun, FiMoon, FiMenu, FiX,
  FiExternalLink, FiGithub, FiLinkedin, FiSend, FiCode, FiDatabase, FiLayout,
  FiUsers, FiServer, FiCpu, FiAward, FiCheckCircle,
} from "react-icons/fi";
import {
  SiPython, SiC, SiCplusplus, SiOpenjdk, SiJavascript, SiHtml5, SiCss, SiReact,
  SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, SiGithub,
  SiPostman, SiLeetcode, SiCodechef, SiHackerrank, SiFastapi, SiScikitlearn,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

export const Route = createFileRoute("/")({ component: Portfolio });

/* ---------- helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

function Section({
  id, className = "", children,
}: { id: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={`relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div variants={fadeUp} className="mb-14 text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold sm:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full gradient-bg" />
    </motion.div>
  );
}

/* ---------- Portfolio ---------- */
function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = useMemo(
    () => [
      { href: "#home", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#skills", label: "Skills" },
      { href: "#projects", label: "Projects" },
      { href: "#education", label: "Education" },
      { href: "#profiles", label: "Profiles" },
      { href: "#achievements", label: "Achievements" },
      { href: "#certificates", label: "Certificates" },
      { href: "#contact", label: "Contact" },
    ],
    [],
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Loading screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="mx-auto h-14 w-14 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: "oklch(0.65 0.19 258)",
                  borderRightColor: "oklch(0.62 0.22 300)",
                }}
              />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Loading portfolio
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left gradient-bg"
      />

      {/* Animated background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/25 blur-3xl animate-blob" />
        <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-secondary/25 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
      </div>

      {/* Navbar */}
      <header className="fixed left-0 right-0 top-0 z-40">
        <div className="mx-auto mt-4 max-w-6xl px-4">
          <nav className="glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
            <a href="#home" className="font-display text-lg font-bold">
              <span className="gradient-text">PC.</span>
            </a>
            <ul className="hidden items-center gap-6 md:flex">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border transition-colors hover:bg-muted"
              >
                {theme === "dark" ? <FiSun /> : <FiMoon />}
              </button>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border md:hidden"
                aria-label="Menu"
              >
                {menuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </nav>
          <AnimatePresence>
            {menuOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="glass mt-2 flex flex-col gap-1 rounded-2xl p-2 md:hidden"
              >
                {nav.map((n) => (
                  <li key={n.href}>
                    <a
                      onClick={() => setMenuOpen(false)}
                      href={n.href}
                      className="block rounded-lg px-4 py-2 text-sm hover:bg-muted"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </header>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Profiles />
      <Achievements />
      <Certificates />
      <Contact />
      <Footer />

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full gradient-bg text-primary-foreground shadow-lg glow-primary hover:scale-110 transition-transform"
          >
            <FiArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Hero ---------- */
function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = words[i % words.length];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      const next = del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      setText(next);
      if (!del && next === current) setTimeout(() => setDel(true), 1400);
      else if (del && next === "") { setDel(false); setI((v) => v + 1); }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return (
    <span>
      {text}
      <span className="animate-blink text-accent">|</span>
    </span>
  );
}

function Hero() {
  const snippets = [
    "const dev = 'Sai Prathyusha';", "function solve(problem){...}", "git commit -m 'ship it'",
    "SELECT * FROM projects;", "npm run build", "O(n log n)",
  ];
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 hero-bg">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {snippets.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.35, 0.35, 0], y: [-10, -60] }}
            transition={{ duration: 8, repeat: Infinity, delay: i * 1.2, ease: "easeInOut" }}
            className="absolute font-mono text-xs text-muted-foreground sm:text-sm"
            style={{
              top: `${10 + (i * 12) % 70}%`,
              left: `${(i * 17) % 85}%`,
            }}
          >
            {s}
          </motion.div>
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">
          <motion.div variants={fadeUp} className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Available for SDE opportunities
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl font-bold leading-tight sm:text-6xl">
            Hi, I'm <span className="gradient-text">Sai Prathyusha</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 font-mono text-base text-accent sm:text-lg">
            <Typewriter words={["Computer Science Engineer", "Full Stack Developer", "Problem Solver"]} />
          </motion.p>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-muted-foreground">
            I'm a passionate Computer Science Engineering student who enjoys building scalable web applications,
            solving data structures &amp; algorithms problems, and developing real-world software solutions.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl gradient-bg px-5 py-3 text-sm font-semibold text-primary-foreground glow-primary transition-transform hover:scale-105">
              View Projects <FiExternalLink className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-xl border border-border glass px-5 py-3 text-sm font-semibold hover:bg-muted">
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">
              <FiMail /> Contact Me
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4 text-lg text-muted-foreground">
            <a href="https://github.com" aria-label="GitHub" className="hover:text-foreground transition-colors"><FiGithub /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-foreground transition-colors"><FiLinkedin /></a>
            <a href="mailto:saiabcdef1@gmail.com" aria-label="Email" className="hover:text-foreground transition-colors"><FiMail /></a>
          </motion.div>
        </motion.div>

        {/* Right side illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-primary/30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-6 rounded-full border border-secondary/30"
          />
          <div className="absolute inset-12 rounded-full gradient-bg opacity-20 blur-2xl" />

          <div className="absolute inset-0 grid place-items-center">
            <div className="glass grid h-56 w-56 place-items-center rounded-3xl shadow-2xl sm:h-64 sm:w-64">
              <div className="font-mono text-sm leading-relaxed">
                <div><span className="text-secondary">const</span> <span className="text-accent">dev</span> = &#123;</div>
                <div className="pl-4">name: <span className="text-primary">'Prathyusha'</span>,</div>
                <div className="pl-4">role: <span className="text-primary">'SDE'</span>,</div>
                <div className="pl-4">stack: <span className="text-primary">'MERN'</span>,</div>
                <div className="pl-4">loves: <span className="text-primary">'DSA'</span>,</div>
                <div>&#125;;</div>
              </div>
            </div>
          </div>

          {[SiReact, SiNodedotjs, SiPython, SiMongodb, SiJavascript, SiGithub].map((Icon, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const r = 44;
            return (
              <motion.div
                key={i}
                className="glass absolute grid h-12 w-12 place-items-center rounded-xl text-xl text-accent"
                style={{
                  top: `${50 + Math.sin(angle) * r}%`,
                  left: `${50 + Math.cos(angle) * r}%`,
                  transform: "translate(-50%, -50%)",
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Icon />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  const points = [
    "Final Year Computer Science Engineering student",
    "Interested in Software Development",
    "Strong understanding of Data Structures & Algorithms",
    "Passionate about Full Stack Development",
    "Love learning new technologies",
    "Seeking Software Engineer opportunities",
  ];
  const cards = [
    { icon: FiCpu, title: "Problem Solving", desc: "Turning complex problems into clean, efficient solutions." },
    { icon: FiLayout, title: "Web Development", desc: "Modern, responsive user interfaces with React & Tailwind." },

    { icon: FiDatabase, title: "Database Design", desc: "Relational & NoSQL schema design with MongoDB / MySQL." },

    { icon: FiUsers, title: "Team Collaboration", desc: "Agile mindset, Git workflow, communication first." },
  ];

  return (
    <Section id="about">
      <SectionTitle eyebrow="Introduction" title="About Me" />
      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div variants={fadeUp} className="glass rounded-3xl p-8">
          <h3 className="mb-4 text-2xl font-semibold">A short story.</h3>
          <p className="text-muted-foreground">
            I build software that's useful, fast and delightful. Whether it's a full-stack platform,
            a data-heavy dashboard, or a tricky algorithmic challenge, I love shipping products that
            solve real problems and scale gracefully.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm">
                <FiCheckCircle className="mt-0.5 shrink-0 text-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
              className="glass group rounded-2xl p-5 transition-shadow hover:shadow-[var(--shadow-glow)]"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl gradient-bg text-primary-foreground">
                <Icon />
              </div>
              <h4 className="mb-1 font-semibold">{title}</h4>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  const groups: {
    title: string;
    items: { name: string; level: number; icon?: React.ComponentType<{ className?: string }> }[];
  }[] = [
      {
        title: "Programming", items: [
          { name: "Python", level: 85, icon: SiPython },
          { name: "C", level: 75, icon: SiC },
          { name: "JavaScript", level: 72, icon: SiJavascript },
        ]
      },
      {
        title: "Frontend", items: [
          { name: "HTML", level: 75, icon: SiHtml5 },
          { name: "CSS", level: 75, icon: SiCss },

        ]
      },
      {
        title: "Backend", items: [

          { name: "REST APIs", level: 88 },
        ]
      },
      {
        title: "Database", items: [
          { name: "MongoDB", level: 60, icon: SiMongodb },
          { name: "MySQL", level: 80, icon: SiMysql },
        ]
      },

      {
        title: "Concepts", items: [
          { name: "Data Structures", level: 80 },
          { name: "Algorithms", level: 75 },
          { name: "OOP", level: 75 },
          { name: "DBMS", level: 80 },
          { name: "Operating Systems", level: 75 },
          { name: "Computer Networks", level: 60 },
        ]
      },
    ];

  return (
    <Section id="skills">
      <SectionTitle eyebrow="Toolkit" title="Skills & Expertise" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <motion.div key={g.title} variants={fadeUp} className="glass rounded-2xl p-6">
            <h3 className="mb-5 font-display text-lg font-semibold">
              <span className="gradient-text">{g.title}</span>
            </h3>
            <ul className="space-y-4">
              {g.items.map((s) => (
                <li key={s.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      {s.icon && <s.icon className="text-accent" />}
                      {s.name}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className="h-full rounded-full gradient-bg"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */
type Project = { title: string; desc: string; stack: { name: string; icon?: React.ComponentType<{ className?: string }> }[]; live: string; github: string; };

function Projects() {
  const projects: Project[] = [
    {
      title: "ScribeGuard — Plagiarism Detector",
      desc: "A plagiarism detection web application using FastAPI that compares text, documents, and source code using TF-IDF and n-gram similarity techniques.",
      stack: [
        { name: "Python", icon: SiPython }, { name: "FastAPI", icon: SiFastapi },
        { name: "TF-IDF" }, { name: "Scikit-learn", icon: SiScikitlearn },
      ],
      live: "#", github: "https://github.com/Prathyusha192006/Plagiarism-Checker",
    },
    {
      title: "Job Board & Resume Portal",
      desc: "A multi-role job portal for 3 user types (students, employers, admins) with role-based access control, JWT authentication, and real-time chat using React, Node.js, Express.js, and MongoDB.",
      stack: [
        { name: "React", icon: SiReact }, { name: "Node.js", icon: SiNodedotjs },
        { name: "Express", icon: SiExpress }, { name: "MongoDB", icon: SiMongodb }, { name: "JWT" },
      ],
      live: "https://job-board-resume-submission-portal.vercel.app/", github: "https://github.com/Prathyusha192006/JobBoard_Resume_Submission_Portal",
    },
    {
      title: "Placement Batch Tracker",
      desc: "A RESTful API in Python and Flask to manage placement records covering batch allocation and status tracking across MySQL.",
      stack: [
        { name: "Python", icon: SiPython }, { name: "Flask", icon: SiPython }, { name: "MySQL", icon: SiMysql },
      ],
      live: "#", github: "https://github.com/Prathyusha192006/Placement_Batch_Tracking_System",
    },
    {
      title: "Swiggy Clone — Food Delivery UI",
      desc: "A pixel-perfect, responsive food delivery interface using HTML5 and CSS.",
      stack: [
        { name: "HTML", icon: SiHtml5 }, { name: "CSS", icon: SiCss },
      ],
      live: "#", github: "https://github.com/Prathyusha192006/swiggy-clone",
    },
  ];

  return (
    <Section id="projects">
      <SectionTitle eyebrow="Recent Work" title="Featured Projects" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className="group glass relative flex flex-col overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-[var(--shadow-glow-purple)]"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-opacity group-hover:opacity-100" />
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
              0{i + 1} / Project
            </div>
            <h3 className="mb-3 text-xl font-semibold leading-snug">{p.title}</h3>
            <p className="mb-5 flex-1 text-sm text-muted-foreground">{p.desc}</p>
            <div className="mb-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs">
                  {s.icon && <s.icon className="text-accent" />}
                  {s.name}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <a href={p.live} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg gradient-bg px-3 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                <FiExternalLink /> Live Demo
              </a>
              <a href={p.github} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted">
                <FiGithub /> GitHub
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Education ---------- */
function Education() {
  const items = [
    { year: "2023 — 2027", title: "Bachelor of Technology", place: "Computer Science Engineering — Vignan University, Guntur, India", detail: "CGPA: 8.04 / 10.0" },
    { year: "2020 — 2022", title: "Higher Secondary (12th)", place: "Mathematics, Physics, Chemistry", detail: "Percentage: 90%" },
    { year: "2020", title: "Secondary (10th)", place: "State Board", detail: "Percentage: 95%" },
  ];
  return (
    <Section id="education">
      <SectionTitle eyebrow="Journey" title="Education" />
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 h-full w-px bg-border md:left-1/2" />
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            variants={fadeUp}
            className={`relative mb-10 flex flex-col gap-4 md:flex-row md:items-center ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}
          >
            <div className="absolute left-4 top-3 h-3 w-3 -translate-x-1/2 rounded-full gradient-bg glow-primary md:left-1/2" />
            <div className={`glass ml-10 rounded-2xl p-5 md:ml-0 md:w-[46%] ${i % 2 === 0 ? "md:mr-auto md:pr-6" : "md:ml-auto md:pl-6"}`}>
              <p className="mb-1 font-mono text-xs uppercase tracking-widest text-accent">{it.year}</p>
              <h3 className="text-lg font-semibold">{it.title}</h3>
              <p className="text-sm text-muted-foreground">{it.place}</p>
              <p className="mt-2 text-sm font-medium">{it.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Profiles ---------- */
function Profiles() {
  const profiles = [
    { name: "LeetCode", icon: SiLeetcode, url: "https://leetcode.com/u/prathyusha___1199" },
    { name: "CodeChef", icon: SiCodechef, url: "https://www.codechef.com/users/prathyusha_60" },
    { name: "HackerRank", icon: SiHackerrank, url: "https://www.hackerrank.com/profile/saiabcdef1" },
    { name: "GitHub", icon: SiGithub, url: "https://github.com/Prathyusha192006" },
    { name: "LinkedIn", icon: FiLinkedin, url: "https://www.linkedin.com/in/sai-prathyusha-chaluvadi-b5b392322/" },
  ];
  return (
    <Section id="profiles">
      <SectionTitle eyebrow="Presence" title="Coding Profiles" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profiles.map(({ name, icon: Icon, url }) => (
          <motion.a
            key={name}
            href={url} target="_blank" rel="noreferrer"
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="glass group flex items-center gap-4 rounded-2xl p-5 transition-shadow hover:shadow-[var(--shadow-glow)]"
          >
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl gradient-bg text-2xl text-primary-foreground">
              <Icon />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{name}</h3>
              <p className="truncate text-xs text-muted-foreground"></p>
            </div>
            <FiExternalLink className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Achievements ---------- */
function Achievements() {
  const items = [
    {
      title: "Coding Problem Solving",
      desc: "Solved coding problems on LeetCode, CodeChef, and HackerRank, strengthening DSA and problem-solving skills.",
      icon: FiAward,
    },
    {
      title: "Event Coordinator",
      desc: "Coordinated logistics and managed a team of 20+ volunteers for Mahotsav Fest at VFSTR University.",
      icon: FiUsers,
    },
  ];
  return (
    <Section id="achievements">
      <SectionTitle eyebrow="Milestones" title="Achievements" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title, desc, icon: Icon }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass rounded-2xl p-5"
          >
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl gradient-bg text-primary-foreground">
              <Icon />
            </div>
            <h4 className="mb-1 text-sm font-semibold">{title}</h4>
            <p className="text-xs text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Certificates ---------- */
type Certificate = { title: string; issuer: string; year: string };
function Certificates() {
  const certs: Certificate[] = [
    { title: "Foundations of Prompt Engineering", issuer: "AWS", year: "2024" },
    { title: "Google Cloud Skills Boost (L4G)", issuer: "Google", year: "2024" },
    { title: "Python: Complete Beginner to Advanced", issuer: "GeeksforGeeks", year: "2023" },
    { title: "Data Analytics Job Simulation", issuer: "Deloitte", year: "2024" },
    { title: "Public Speaking", issuer: "NPTEL", year: "2023" },
  ];
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <Section id="certificates">
      <SectionTitle eyebrow="Credentials" title="Certificates" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <motion.button
            key={c.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            onClick={() => setActive(c)}
            className="glass group overflow-hidden rounded-2xl text-left transition-shadow hover:shadow-[var(--shadow-glow)]"
          >
            <div className="relative flex h-40 items-center justify-center gradient-bg">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white, transparent 40%)" }} />
              <div className="glass rounded-xl px-4 py-2 font-mono text-xs">CERTIFICATE</div>
            </div>
            <div className="p-5">
              <h4 className="font-semibold">{c.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{c.issuer} • {c.year}</p>
              <p className="mt-3 text-xs text-accent">Click to preview →</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass w-full max-w-2xl overflow-hidden rounded-3xl"
            >
              <div className="flex h-64 items-center justify-center gradient-bg">
                <FiAward className="text-6xl text-primary-foreground" />
              </div>
              <div className="flex items-start justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold">{active.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{active.issuer} • {active.year}</p>
                </div>
                <button onClick={() => setActive(null)} className="rounded-lg border border-border p-2 hover:bg-muted">
                  <FiX />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const info = [
    { icon: FiMail, label: "Email", value: "saiabcdef1@gmail.com" },
    { icon: FiPhone, label: "Phone", value: "+91 96425 55583" },
    { icon: FiLinkedin, label: "LinkedIn", value: "linkedin.com/in/sai-prathyusha" },
    { icon: FiGithub, label: "GitHub", value: "github.com/sai-prathyusha" },
    { icon: FiMapPin, label: "Location", value: "Bapatla, Andhra Pradesh, India" },
  ];

  return (
    <Section id="contact">
      <SectionTitle eyebrow="Say hello" title="Get in Touch" />
      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div variants={fadeUp} className="glass rounded-3xl p-8 lg:col-span-2">
          <h3 className="mb-2 text-xl font-semibold">Let's build something.</h3>
          <p className="mb-6 text-sm text-muted-foreground">
            I'm open to internships, full-time SDE roles, freelance projects, or just a chat about tech.
          </p>
          <ul className="space-y-4">
            {info.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-bg text-primary-foreground">
                  <Icon />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                  <p className="truncate text-sm font-medium">{value}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          variants={fadeUp}
          onSubmit={(e) => { e.preventDefault(); setStatus("sent"); setTimeout(() => setStatus("idle"), 3000); }}
          className="glass grid gap-4 rounded-3xl p-8 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="How can I help?" />
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required rows={5} maxLength={1000}
              placeholder="Tell me about your project or opportunity…"
              className="w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl gradient-bg px-5 py-3 text-sm font-semibold text-primary-foreground glow-primary transition-transform hover:scale-[1.02]"
          >
            {status === "sent" ? <><FiCheckCircle /> Message sent</> : <><FiSend /> Send Message</>}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        id={name} name={name} type={type} required maxLength={200} placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
      />
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const links = ["home", "about", "skills", "projects", "contact"];
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <h4 className="font-display text-lg font-bold gradient-text">Sai Prathyusha Chaluvadi</h4>
          <p className="mt-2 text-sm text-muted-foreground">
            Computer Science Engineer building thoughtful software.
          </p>
        </div>
        <div>
          <h5 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">Quick Links</h5>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l}`} className="capitalize text-muted-foreground hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">Elsewhere</h5>
          <div className="flex gap-3">
            {[
              { icon: FiGithub, url: "https://github.com/Prathyusha192006" },
              { icon: FiLinkedin, url: "https://www.linkedin.com/in/sai-prathyusha-chaluvadi-b5b392322/" },
              { icon: FiMail, url: "mailto:saiabcdef1@gmail.com" },
            ].map(({ icon: Icon, url }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="glass grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-muted">
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        Made with <span className="text-destructive">♥</span> by Sai Prathyusha Chaluvadi © {new Date().getFullYear()}
      </div>
    </footer>
  );
}
