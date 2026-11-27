import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight, Award, ChevronDown, Download, Github, GraduationCap, Languages, Linkedin, Mail,
  MapPin, Menu, Moon, Sun, X,
} from "lucide-react";
import { AskMe } from "@/components/AskMe";
import {
  awards, certifications, education, experience, languages, marquee, profile, projects,
  skillGroups, stats,
} from "@/content/portfolio";

const TITLE = "Ahmed Salah Bube | Full Stack Engineer";
const DESC =
  "Full Stack Engineer in Mogadishu specializing in Frappe/ERPNext and PHP backends, REST APIs, and enterprise platforms for education and business.";
const SITE_URL = "https://asbube.vercel.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Ahmed Salah Bube" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {prefix}
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function SectionHeading({ num, label, title }: { num: string; label: string; title: ReactNode }) {
  return (
    <Reveal className="mb-12">
      <p className="label-mono">
        {num} / {label}
      </p>
      <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-5xl">{title}</h2>
    </Reveal>
  );
}

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };
  return { dark, toggle };
}

function CvButton({ variant = "outline", className = "" }: { variant?: "solid" | "outline"; className?: string }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition";
  const style =
    variant === "solid"
      ? "bg-primary text-primary-foreground hover:opacity-90"
      : "border border-border bg-card hover:border-primary hover:text-primary";
  return (
    <a href={profile.resume} download={profile.resumeName} className={`${base} ${style} ${className}`}>
      <Download className="h-4 w-4" aria-hidden /> Download CV
    </a>
  );
}

function Index() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const hero = document.getElementById("top");
      setPastHero(hero ? hero.getBoundingClientRect().bottom < 0 : false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const navBar = scrolled || menu ? "border-b border-border bg-background/80 backdrop-blur-md" : "border-b border-transparent";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>

      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${navBar}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">
            {profile.short}<span className="text-primary">.</span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-1 text-sm md:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  active === n.id ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <CvButton className="hidden px-4 py-2 text-sm sm:inline-flex" />
            <button
              onClick={toggle}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card transition hover:border-primary"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              aria-label="Toggle menu"
              aria-expanded={menu}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card md:hidden"
            >
              {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${menu ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <nav aria-label="Mobile" className="min-h-0">
            <div className="flex flex-col gap-1 px-6 pb-5">
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}
                  className={`rounded-xl px-3 py-2.5 ${active === n.id ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}>
                  {n.label}
                </a>
              ))}
              <CvButton variant="solid" className="mt-2 px-4 py-2.5 text-sm" />
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden pt-36 pb-16">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="label-mono">{profile.role} · {profile.location}</p>
              <h1 className="mt-6 font-light leading-[0.95] tracking-tight" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>
                {profile.name} — <em className="serif-italic">Full Stack</em> Engineer.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">
                  View my work <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <CvButton className="px-6 py-3" />
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden /> EAT (UTC+3) · open to remote
                </span>
              </div>
            </Reveal>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border lg:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 80} className="bg-card p-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                    <Counter value={s.value} prefix={s.prefix ?? ""} suffix={s.suffix} />
                  </dd>
                  <p className="mt-2 text-sm text-muted-foreground" aria-hidden>{s.label}</p>
                </Reveal>
              ))}
            </dl>
          </div>
          <div className="relative mt-14 overflow-hidden border-y border-border py-4" aria-hidden>
            <div className="marquee-track flex w-max gap-10 font-mono text-sm text-muted-foreground">
              {[...marquee, ...marquee].map((t, i) => (
                <span key={i} className="flex items-center gap-10">
                  {t} <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading num="01" label="About" title={<>Engineer, lead, <em className="serif-italic">mentor</em>.</>} />
          <Reveal className="grid gap-8 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-muted-foreground">
               I'm a Full Stack Engineer at Yooltech in Mogadishu with 4+ years of experience building enterprise
               web and mobile platforms for education, business management and Hajj &amp; Umrah services.
               I specialize in Frappe/ERPNext and PHP (CodeIgniter) backends, RESTful APIs and system integration.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
               I've led development of Schoolly, EasyTouch and Cabqari, and migrated three years of legacy data
               for Hoygaxamar — over 10,000 student records — with zero data loss. My server and application
               tuning reduced API response times and page load times by approximately 40%. I also mentor
               3+ junior developers and lead code reviews.
            </p>
          </Reveal>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading num="02" label="Skills" title={<>What I <em className="serif-italic">work</em> with</>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 60} className="soft-card lift p-6">
                <h3 className="text-lg font-medium">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full bg-accent px-3 py-1 font-mono text-xs text-accent-foreground">{it}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading num="03" label="Experience" title={<>Where I've <em className="serif-italic">worked</em></>} />
          <ol className="relative ml-2 border-l-2 border-primary/40 sm:ml-4">
            {experience.map((job) => (
              <li key={job.role + job.company} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                <span aria-hidden className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-background bg-primary" />
                <Reveal>
                  <p className="font-mono text-xs text-muted-foreground">{job.period} · {job.location}</p>
                  <h3 className="mt-2 text-2xl font-medium">{job.role}</h3>
                  <p className="mt-1 text-primary">{job.company}</p>
                  {job.blurb && <p className="mt-3 max-w-3xl text-sm italic text-muted-foreground">{job.blurb}</p>}
                  <ul className="mt-5 max-w-3xl space-y-2.5 text-muted-foreground">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading num="04" label="Projects" title={<>Selected <em className="serif-italic">case studies</em></>} />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => {
              const isOpen = open === p.name;
              const id = `proj-${i}`;
              return (
                <Reveal key={p.name} delay={i * 80} className="soft-card lift flex flex-col p-7 sm:p-8">
                  <article className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs text-accent-foreground">{p.tag}</span>
                      <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
                    </div>
                    <h3 className="mt-5 text-2xl font-medium leading-snug">{p.name}</h3>
                    <p className="mt-3 text-muted-foreground">{p.summary}</p>
                    <div className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div id={id} className="min-h-0 overflow-hidden">
                        <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                          {p.details.map((d) => (
                            <li key={d} className="flex gap-3">
                              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <button
                      onClick={() => setOpen(isOpen ? null : p.name)}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      className="mt-6 inline-flex items-center gap-1.5 self-start font-mono text-xs text-primary"
                    >
                      {isOpen ? "Hide details" : "Show details"}
                      <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading num="05" label="Education" title={<>Education, awards &amp; <em className="serif-italic">certifications</em></>} />
          <div className="grid gap-5 lg:grid-cols-3">
            <Reveal className="soft-card p-6">
              <GraduationCap className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-medium">{education.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{education.school}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{education.period}</p>
            </Reveal>
            <Reveal delay={80} className="soft-card p-6">
              <Award className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-medium">Awards</h3>
              <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                {awards.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={160} className="soft-card p-6">
              <Languages className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-medium">Languages</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {languages.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </Reveal>
          </div>
          <Reveal className="soft-card mt-5 p-6">
            <h3 className="font-medium">Certifications</h3>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center">
            <p className="label-mono">06 / Contact</p>
            <h2 className="mt-4 text-4xl font-light tracking-tight sm:text-6xl">
              Let's build something <em className="serif-italic">together</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              I'm open to remote opportunities and interesting projects. My inbox is always open.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">
                <Mail className="h-4 w-4" aria-hidden /> Say hello
              </a>
              <CvButton className="px-6 py-3" />
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-medium transition hover:border-primary hover:text-primary">
                <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-medium transition hover:border-primary hover:text-primary">
                <Github className="h-4 w-4" aria-hidden /> GitHub
              </a>
            </div>
            <p className="mt-6 font-mono text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </section>

        <div className="border-t border-border">
          <AskMe />
        </div>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        Designed &amp; built by {profile.name}
      </footer>

      <CvButton
        variant="solid"
        className={`fixed bottom-5 right-5 z-40 px-5 py-3 text-sm shadow-lg transition-all duration-500 ${
          pastHero ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      />
    </div>
  );
}
