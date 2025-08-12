import { useState } from "react";
import { motion } from "framer-motion";
import { Github, FileText, Mail, MapPin, ExternalLink, Rocket, Satellite, Wrench } from "lucide-react";

// ────────────────────────────────────────────────────────────────────────────────
// Quick-edit content (swap text/links only)
// ────────────────────────────────────────────────────────────────────────────────
const CONTACT = {
  name: "Dhruv Joshi",
  title: "Mechanical Engineer — Dynamics & Controls",
  blurb:
    "M.S. candidate (May 2026). I build physics‑based models and turn them into reliable, testable control software.",
  location: "Cary, NC",
  email: "dhruvj25@gmail.com",
  linkedin: "https://www.linkedin.com/in/djoshi02/",
  resume: "#", // drop a PDF link here
  github: "#", // add repo profile link
};

const PROJECTS = [
  {
    title: "3‑DOF Stewart Platform",
    summary:
      "Built a 3‑DOF platform and implemented LQR + trajectory optimization (single/multiple shooting, collocation) for real‑time obstacle‑avoidance.",
    tags: ["LQR", "Trajectory Opt", "Real‑time", "Embedded"],
    links: { demo: "#", code: "#", media: "#" },
    icon: <Wrench className="h-5 w-5"/>,
  },
  {
    title: "Spacecraft Attitude — Nonlinear Model",
    summary:
      "Derived Euler‑based attitude dynamics for LEO including gravity‑gradient moments; explored stability and control implications.",
    tags: ["LEO", "Gravity Gradient", "Nonlinear"],
    links: { paper: "#", code: "#" },
    icon: <Satellite className="h-5 w-5"/>,
  },
  {
    title: "Ball–Beam Balancer (1‑D)",
    summary:
      "Modeled system and tuned a PID controller to move a ball between setpoints quickly and stably with minimal overshoot.",
    tags: ["PID", "System ID"],
    links: { demo: "#", code: "#" },
    icon: <Wrench className="h-5 w-5"/>,
  },
  {
    title: "Rocket Body 3‑D Dynamics",
    summary:
      "6‑DOF flight model using Euler equations + quaternions to simulate ascent, staging, and descent/recovery.",
    tags: ["6‑DOF", "Quaternions", "Aero"],
    links: { paper: "#", code: "#" },
    icon: <Rocket className="h-5 w-5"/>,
  },
];

const EXPERIENCE = [
  {
    company: "Corvid Technologies",
    title: "Mechanical Engineer (Intern)",
    dates: "May–Aug 2025",
    bullets: [
      "Refined a low‑density polyurethane shock model; tuned parameters so LS‑DYNA simulations agreed with flyer‑plate Hugoniot data.",
    ],
  },
  {
    company: "Honda Aircraft Company",
    title: "Flight Test Engineer (Intern)",
    dates: "May–Aug 2023",
    bullets: [
      "Analyzed HA‑420 autothrottle performance in MATLAB; compared commanded vs measured profiles and authored test notes.",
    ],
  },
  {
    company: "NAVAIR / NAWCAD",
    title: "Flight Test Engineer (Intern)",
    dates: "Jun–Aug 2022",
    bullets: [
      "Supported F/A‑18 stores‑compatibility (AVSC) flight testing; planned runs, reduced data, and verified envelope requirements.",
    ],
  },
];

const SKILLS = [
  "MATLAB", "Simulink (basic)", "Python", "NumPy/Pandas", "Git",
  "LS‑DYNA", "Siemens NX", "Cubit", "ParaView",
  "Kalman Filtering", "Optimal/Linear Control", "Trajectory Opt",
];

// Small helper components
const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">{title}</h2>
    {children}
  </section>
);

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium shadow-sm">
    {children}
  </span>
);

// ────────────────────────────────────────────────────────────────────────────────
// Page
// ────────────────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [year] = useState(new Date().getFullYear());

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Nav */}
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/80 bg-white/70 border-b">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold">{CONTACT.name}</a>
          <div className="hidden sm:flex gap-5 text-sm">
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#experience" className="hover:underline">Experience</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </nav>
      </div>

      {/* Hero */}
      <header id="home" className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-6 sm:p-8 shadow-xl bg-white border"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{CONTACT.title}</h1>
              <p className="mt-3 max-w-2xl text-slate-600">{CONTACT.blurb}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-700">
                <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4"/> {CONTACT.location}</span>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="h-4 w-4"/> {CONTACT.email}</a>
                {CONTACT.linkedin && (
                  <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><ExternalLink className="h-4 w-4"/> LinkedIn</a>
                )}
                {CONTACT.github && (
                  <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4"/> GitHub</a>
                )}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#projects" className="inline-flex justify-center rounded-2xl border px-4 py-2 shadow-sm hover:shadow font-medium">View Projects</a>
              <a href={CONTACT.resume} className="inline-flex justify-center rounded-2xl bg-slate-900 text-white px-4 py-2 shadow hover:shadow-lg font-medium">Download Résumé</a>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="rounded-2xl border bg-white shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-center gap-2 text-slate-700 mb-2">
                  {p.icon}
                  <h3 className="font-semibold text-lg tracking-tight">{p.title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map(t => <Chip key={t}>{t}</Chip>)}
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  {p.links.demo && <a href={p.links.demo} className="inline-flex items-center gap-1 hover:underline"><ExternalLink className="h-4 w-4"/> Demo</a>}
                  {p.links.code && <a href={p.links.code} className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4"/> Code</a>}
                  {p.links.paper && <a href={p.links.paper} className="inline-flex items-center gap-1 hover:underline"><FileText className="h-4 w-4"/> Paper</a>}
                  {p.links.media && <a href={p.links.media} className="inline-flex items-center gap-1 hover:underline"><FileText className="h-4 w-4"/> Media</a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {EXPERIENCE.map((e) => (
            <div key={e.company} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-lg tracking-tight">{e.title} — {e.company}</h3>
                <span className="text-sm text-slate-600">{e.dates}</span>
              </div>
              <ul className="mt-2 list-disc list-inside text-slate-700 space-y-1">
                {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Get in touch">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-slate-700">I’m looking for roles in dynamics, controls, GNC, and simulation. If my work aligns with your needs, let’s talk.</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="h-4 w-4"/> {CONTACT.email}</a>
            {CONTACT.linkedin && (
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><ExternalLink className="h-4 w-4"/> LinkedIn</a>
            )}
            {CONTACT.github && (
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4"/> GitHub</a>
            )}
          </div>
        </div>
      </Section>

      <footer className="py-10 text-center text-sm text-slate-500">
        © {year} {CONTACT.name}
      </footer>
    </div>
  );
}
