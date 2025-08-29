import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  achievements,
  skillGroups,
  experience,
  education,
  languages,
  navItems,
} from "./data";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const MailIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
const LinkedInIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.66 4.8 6.12V21h-4v-5.33c0-1.27-.02-2.9-1.77-2.9-1.78 0-2.05 1.38-2.05 2.8V21h-4z" />
  </svg>
);
const GitHubIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58V20.9c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.86 2.83 1.32 3.52 1 .11-.8.42-1.32.76-1.62-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.23 0 4.63-2.8 5.66-5.48 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z" />
  </svg>
);

const Burger = ({ open }: { open: boolean }) => (
  <svg
    className="w-6 h-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    {open ? (
      <path d="M6 6l12 12M6 18L18 6" strokeWidth="2" strokeLinecap="round" />
    ) : (
      <>
        <path
          d="M4 6h16M4 12h16M4 18h16"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    )}
  </svg>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme") as "light" | "dark" | null;
    if (saved) return saved;
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Close menu on hash change / link click
  useEffect(() => {
    const handler = () => setOpen(false);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <div>
      <motion.div className="progress" style={{ scaleX }} />

      <nav className="nav-bg fixed inset-x-0 top-0 z-50">
        <div className="container-nav flex items-center justify-between py-3">
          <div className="font-semibold">Juan José Churruarín</div>
          <div className="hidden md:flex items-center flex-wrap gap-3">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={"#" + n.id}
                className="text-slate-600 hover:text-slate-900 dark:text-muteddark dark:hover:text-textdark"
              >
                {n.label}
              </a>
            ))}
            <button
              className="btn-outline"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>
          <div className="flex md:hidden items-center gap-2">
            <button
              aria-label="Toggle theme"
              className="btn-outline"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
            <button
              aria-label="Open menu"
              className="btn-outline"
              onClick={() => setOpen(!open)}
            >
              <Burger open={open} />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden border-t border-slate-200 dark:border-borderdark"
            >
              <div className="container-max py-3 flex flex-col gap-2">
                {navItems.map((n) => (
                  <a
                    key={n.id}
                    href={"#" + n.id}
                    className="text-slate-700 hover:text-slate-900 dark:text-textdark"
                  >
                    {n.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <header
        id="about"
        className="container-max mt-20 md:mt-8 pt-26 md:pt-28 min-h-[60vh] md:min-h-[72vh] flex items-center"
      >
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-3"
        >
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
            Fullstack Software Engineer
          </h1>
          <p className="text-slate-600 dark:text-muteddark max-w-prose">
            I enjoy building clean and responsive web applications using React
            and TypeScript, with a focus on clarity and smooth user experience.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {achievements.map((a) => (
              <motion.span
                key={a}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="badge"
              >
                ✓ {a}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </header>

      <section id="skills" className="section container-max">
        <motion.h3
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xl font-semibold mb-3"
        >
          Skills
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillGroups.map((g) => (
            <motion.div
              key={g.title}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-semibold">{g.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {g.items.map((i) => (
                  <span key={i} className="badge">
                    {i}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="work" className="section container-max">
        <motion.h3
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xl font-semibold mb-3"
        >
          Work Experience
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {experience.map((e) => (
            <motion.div
              key={e.role + e.company}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="text-lg font-semibold">
                  {e.role} · {e.company}
                </h4>
                <small className="text-slate-600 dark:text-muteddark">
                  {e.from} – {e.to}
                </small>
              </div>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="education" className="section container-max">
        <motion.h3
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xl font-semibold mb-3"
        >
          Education
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {education.map((ed) => (
            <motion.div
              key={ed.title}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="card"
            >
              <h4 className="text-lg font-semibold">{ed.title}</h4>
              <p className="text-slate-600 dark:text-muteddark">
                {ed.institution} · {ed.years}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="languages" className="section container-max">
        <motion.h3
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xl font-semibold mb-3"
        >
          Languages
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {languages.map((l) => (
            <motion.div
              key={l.name}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="card"
            >
              <h4 className="text-lg font-semibold">
                {`${l.name}  ${l.icon}`}
              </h4>
              <p className="text-slate-600 dark:text-muteddark">{l.level}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="section container-max">
        <motion.h3
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-xl font-semibold mb-3"
        >
          Contact
        </motion.h3>
        <div className="flex flex-col md:flex-row gap-2 justify-between">
          <motion.div
            className="card"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold">Let’s work together</h4>
            <p className="text-slate-600 dark:text-muteddark">
              Open to Frontend (React/TS), Fullstack (Node) or Mobile (Ionic)
              roles.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="badge">✓ Clean, maintainable code</span>
              <span className="badge">✓ Product-oriented mindset</span>
              <span className="badge">✓ Clear communication</span>
            </div>
          </motion.div>

          <motion.div
            className="card"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex flex-wrap gap-3 justify-center align-middle">
              <motion.a
                whileHover={{ scale: 1.04, rotate: -0.5 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline"
                href="mailto:jjchurruarin@gmail.com"
              >
                <MailIcon /> Email
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04, rotate: -0.5 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline"
                href="https://www.linkedin.com/in/juan-josé-churruarín-081aab73"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04, rotate: -0.5 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline"
                href="https://github.com/juanjo"
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon /> GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-borderdark text-slate-600 dark:text-muteddark text-center py-8 mt-8">
        © {new Date().getFullYear()} Juan José Churruarin
      </footer>
    </div>
  );
}
