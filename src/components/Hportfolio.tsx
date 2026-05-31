// src/components/Hportfolio.tsx
// Editorial portfolio for Happiness Respis Pasipaola
// Clean single copy — no duplicates
// ============================================================

import { useState, useEffect, useRef } from "react";
import { PROFILE, SKILLS, PROJECTS, EDUCATION } from "../data/hportfolio";


type Skill = {
  name: string;
  level: number;
  group: string;
};

type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  link: string;
};

type Education = {
  degree: string;
  school: string;
  period: string;
  note: string;
};

// ── Design tokens ────────────────────────────────────────────
const C = {
  ink:     "#0a0a08",
  paper:   "#f5f0e8",
  cream:   "#ede7d8",
  rule:    "rgba(10,10,8,0.12)",
  ruleHvy: "rgba(10,10,8,0.35)",
  accent:  "#c8401e",
  muted:   "rgba(10,10,8,0.45)",
  green:   "#2d6a4f",
  blue:    "#1a3a5c",
};

const F = {
  display: "'Playfair Display', 'Georgia', serif",
  sans:    "'DM Sans', 'Helvetica Neue', sans-serif",
  mono:    "'DM Mono', 'Courier New', monospace",
};

// ── Responsive hook ──────────────────────────────────────────
function useBreakpoint() {
  const [w, setW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return {
    isMobile:  w < 640,
    isTablet:  w >= 640 && w < 1024,
    isDesktop: w >= 1024,
    w,
  };
}

// ── Global styles ────────────────────────────────────────────
function Styles() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel  = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);

    const s = document.createElement("style");
    s.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; font-size: 16px; }
      body {
        background: #f5f0e8 !important;
        color: #0a0a08 !important;
        font-family: ${F.sans};
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }
      ::selection { background: #c8401e; color: #fff; }
      ::-webkit-scrollbar { width: 2px; }
      ::-webkit-scrollbar-track { background: #ede7d8; }
      ::-webkit-scrollbar-thumb { background: #0a0a08; }
      a { color: inherit; text-decoration: none; }

      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; } 50% { opacity: 0; }
      }
      .reveal {
        opacity: 0; transform: translateY(20px);
        transition: opacity 0.65s ease, transform 0.65s ease;
      }
      .reveal.in { opacity: 1; transform: translateY(0); }
      .hover-accent { transition: color 0.15s ease; }
      .hover-accent:hover { color: #c8401e; }
      .project-row {
        border-top: 1px solid rgba(10,10,8,0.3);
        transition: background 0.2s ease; cursor: pointer;
      }
      .project-row:hover { background: #ede7d8; }
      .skill-tag {
        display: inline-flex; align-items: center;
        padding: 4px 10px; border: 1px solid rgba(10,10,8,0.3);
        border-radius: 2px; font-size: 11px; font-family: ${F.mono};
        transition: all 0.15s ease; cursor: default; color: #0a0a08;
      }
      .skill-tag:hover { background: #0a0a08; color: #f5f0e8; border-color: #0a0a08; }
      .nav-link {
        font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
        font-family: ${F.mono}; color: rgba(10,10,8,0.45); transition: color 0.15s;
      }
      .nav-link:hover { color: #0a0a08; }
      .marquee-inner {
        display: flex; gap: 40px; white-space: nowrap;
        animation: marquee 20s linear infinite;
      }
      @keyframes marquee {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      .mobile-menu {
        position: fixed; inset: 0; z-index: 99;
        background: #f5f0e8;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 32px;
        animation: fadeUp 0.25s ease;
      }
    `;
    document.head.appendChild(s);
    return () => {
      document.head.removeChild(link);
      document.head.removeChild(s);
    };
  }, []);
  return null;
}

// ── Scroll reveal ────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io  = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

// ── Count-up ─────────────────────────────────────────────────
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val,     setVal]     = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          setStarted(true);
          const dur = 1600, step = 16;
          const inc = end / (dur / step);
          let cur = 0;
          const t = setInterval(() => {
            cur += inc;
            if (cur >= end) { setVal(end); clearInterval(t); }
            else setVal(Math.floor(cur));
          }, step);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, started]);

  return <span ref={ref}>{val}{suffix}</span>;
}

// ── Nav ──────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isMobile, isTablet }  = useBreakpoint();
  const showHamburger           = isMobile || isTablet;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = ["Work", "Skills", "About", "Contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 52, padding: isMobile ? "0 20px" : "0 40px",
        background:    scrolled ? "rgba(245,240,232,0.96)" : "transparent",
        borderBottom:  scrolled ? "1px solid rgba(10,10,8,0.1)" : "none",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        transition: "all 0.3s",
      }}>
        <a href="#top" style={{ fontFamily: F.display, fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>
          HRP<span style={{ color: C.accent }}>.</span>
        </a>

        {!showHamburger && (
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
            ))}
            <a href={`mailto:${PROFILE.email}`}
              style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: "0.08em", padding: "6px 14px", border: "1px solid #0a0a08", background: "#0a0a08", color: "#f5f0e8", transition: "all 0.15s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = C.accent; (e.currentTarget as HTMLElement).style.borderColor = C.accent; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0a0a08"; (e.currentTarget as HTMLElement).style.borderColor = "#0a0a08"; }}>
              HIRE ME
            </a>
          </div>
        )}

        {showHamburger && (
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 4 }}>
            <span style={{ display: "block", width: 22, height: 1.5, background: C.ink, transition: "all 0.25s", transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
            <span style={{ display: "block", width: 22, height: 1.5, background: C.ink, transition: "all 0.25s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: 22, height: 1.5, background: C.ink, transition: "all 0.25s", transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
          </button>
        )}
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: F.display, fontSize: 40, fontWeight: 900, color: C.ink, letterSpacing: "-0.03em", animation: `fadeUp 0.3s ${i * 0.06}s both` }}>
              {l}
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} onClick={() => setMenuOpen(false)}
            style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: "0.1em", padding: "10px 24px", background: C.ink, color: C.paper, textTransform: "uppercase" as const, marginTop: 8, animation: "fadeUp 0.3s 0.28s both" }}>
            HIRE ME
          </a>
        </div>
      )}
    </>
  );
}

// ── Photo frame component ────────────────────────────────────
function PhotoFrame({ size, imgErr, setImgErr, compact }: {
  size: number; imgErr: boolean;
  setImgErr: (v: boolean) => void; compact?: boolean;
}) {
  return (
    <div style={{ position: "relative", width: size }}>
      <div style={{ position: "absolute", inset: compact ? -8 : -12, background: C.cream, border: "1px solid rgba(10,10,8,0.18)", transform: "rotate(4.5deg)", zIndex: 0 }} />
      <div style={{ position: "absolute", inset: compact ? -4 : -6, border: "1px solid rgba(200,64,30,0.3)", transform: "rotate(-2deg)", zIndex: 1 }} />

      <div style={{ position: "relative", zIndex: 2, width: "100%", aspectRatio: "3/4", background: "#e8e2d4", border: "1px solid rgba(10,10,8,0.18)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {PROFILE.avatar && !imgErr ? (
          <img src={PROFILE.avatar} alt={PROFILE.name} onError={() => setImgErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" as const, display: "block" }} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 16 }}>
            <div style={{ width: compact ? 48 : 64, height: compact ? 48 : 64, borderRadius: "50%", background: C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: F.display, fontSize: compact ? 18 : 22, fontWeight: 900, color: C.paper }}>HR</span>
            </div>
            <div style={{ textAlign: "center" as const }}>
              <p style={{ fontFamily: F.display, fontWeight: 700, fontSize: compact ? 11 : 13, color: C.ink, marginBottom: 3 }}>{PROFILE.name.split(" ")[0]}</p>
              <p style={{ fontFamily: F.mono, fontSize: 8, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase" as const }}>{PROFILE.role}</p>
            </div>
          </div>
        )}

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: compact ? "7px 10px" : "9px 12px", background: C.ink, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontFamily: F.mono, fontSize: compact ? 7 : 8, color: C.paper, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>Dar es Salaam</span>
          <span style={{ color: C.accent, fontSize: 8 }}>✦</span>
          <span style={{ fontFamily: F.mono, fontSize: compact ? 7 : 8, color: "rgba(245,240,232,0.45)", letterSpacing: "0.08em" }}>TZ</span>
        </div>
      </div>

      {!compact && (
        <div style={{ position: "absolute", bottom: -16, right: -16, zIndex: 10, background: C.accent, color: C.paper, padding: "7px 12px", fontFamily: F.mono, fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase" as const, transform: "rotate(-4deg)", boxShadow: "3px 3px 0 rgba(10,10,8,0.22)" }}>
          Available<br />for hire ↗
        </div>
      )}
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────
function Hero() {
  const [tick,   setTick]   = useState(0);
  const [imgErr, setImgErr] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();
  const words = ["Insights.", "Decisions.", "Impact.", "Clarity."];
  const photoSize = isMobile ? 150 : isTablet ? 190 : 340;

  useEffect(() => {
    const t = setInterval(() => setTick((n) => (n + 1) % 4), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto", alignItems: "center", padding: isMobile ? "80px 20px 52px" : isTablet ? "90px 32px 60px" : "90px 48px 60px", position: "relative", overflow: "hidden", gap: isMobile ? 36 : isTablet ? 28 : 60 }}>

      {/* Dot grid */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, backgroundImage: "radial-gradient(circle, rgba(10,10,8,0.055) 1px, transparent 1px)", backgroundSize: isMobile ? "22px 22px" : "28px 28px" }} />

      {/* Mobile photo */}
      {isMobile && (
        <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center" }}>
          <PhotoFrame size={photoSize} imgErr={imgErr} setImgErr={setImgErr} compact />
        </div>
      )}

      {/* Left text */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: isMobile ? 20 : 28, fontFamily: F.mono, fontSize: 10, color: C.green, letterSpacing: "0.1em", background: "rgba(45,106,79,0.08)", padding: "5px 12px", border: "1px solid rgba(45,106,79,0.22)" }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: C.green, animation: "blink 2s infinite", display: "inline-block" }} />
          READY
        </div>

        <h1 style={{ fontFamily: F.display, fontWeight: 900, fontSize: isMobile ? "clamp(38px,11vw,52px)" : isTablet ? "clamp(44px,8vw,68px)" : "clamp(52px,6.5vw,92px)", lineHeight: 0.9, letterSpacing: "-0.03em", color: C.ink }}>
          Happiness<br />
          <em style={{ fontStyle: "italic", color: C.muted, fontWeight: 400, fontSize: "0.8em" }}>Respis</em><br />
          Pasipaola
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: isMobile ? 20 : 24 }}>
          <span style={{ width: 24, height: 2, background: C.accent, display: "inline-block", flexShrink: 0 }} />
          <p style={{ fontFamily: F.mono, fontSize: isMobile ? 9 : 10, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase" as const }}>
            Data Science · Full-Stack Development
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: isMobile ? 16 : 20, flexWrap: "wrap" as const }}>
          <p style={{ fontFamily: F.display, fontSize: isMobile ? 16 : isTablet ? 18 : 22, color: C.ink, fontStyle: "italic" }}>Data that drives</p>
          <div key={tick} style={{ fontFamily: F.display, fontSize: isMobile ? 16 : isTablet ? 18 : 22, fontWeight: 700, color: C.accent, animation: "fadeUp 0.35s ease" }}>
            {words[tick]}
          </div>
        </div>

        {!isMobile && (
          <p style={{ marginTop: 18, fontSize: 13, color: C.muted, lineHeight: 1.8, maxWidth: 460 }}>{PROFILE.bio}</p>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: isMobile ? 24 : 28, flexWrap: "wrap" as const }}>
          <a href="#work"
            style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: "0.1em", padding: isMobile ? "10px 22px" : "10px 24px", background: C.ink, color: C.paper, textTransform: "uppercase" as const, transition: "background 0.2s", display: "inline-block" }}
            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = C.accent}
            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = C.ink}>
            VIEW WORK
          </a>
          <a href={`mailto:${PROFILE.email}`}
            style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: "0.1em", padding: isMobile ? "10px 22px" : "10px 24px", border: "1px solid rgba(10,10,8,0.35)", color: C.ink, textTransform: "uppercase" as const, display: "inline-block" }}
            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = C.ink}
            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "rgba(10,10,8,0.35)"}>
            GET IN TOUCH
          </a>
        </div>

        <div style={{ display: "flex", gap: isMobile ? 18 : 32, marginTop: isMobile ? 32 : 44, paddingTop: isMobile ? 20 : 24, borderTop: "1px solid rgba(10,10,8,0.12)", flexWrap: "wrap" as const }}>
          {[
            { end: 3,  suffix: "+", label: "Projects"       },
            { end: 17, suffix: "",  label: "Skills"         },
            { end: 2,  suffix: "+", label: "Years studying" },
            { end: 91, suffix: "%", label: "Best accuracy"  },
          ].map(({ end, suffix, label }) => (
            <div key={label}>
              <p style={{ fontFamily: F.display, fontSize: isMobile ? 24 : isTablet ? 28 : 36, fontWeight: 900, color: C.ink, lineHeight: 1 }}>
                <CountUp end={end} suffix={suffix} />
              </p>
              <p style={{ fontFamily: F.mono, fontSize: 8, color: C.muted, letterSpacing: "0.1em", marginTop: 3, textTransform: "uppercase" as const }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right photo — tablet + desktop */}
      {!isMobile && (
        <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
          <PhotoFrame size={photoSize} imgErr={imgErr} setImgErr={setImgErr} compact={isTablet} />
        </div>
      )}

      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 4, fontFamily: F.mono, fontSize: 8, color: C.muted, letterSpacing: "0.1em", animation: "fadeUp 1s 1.5s both" }}>
        SCROLL <span style={{ fontSize: 12 }}>↓</span>
      </div>
    </section>
  );
}

// ── Marquee band ─────────────────────────────────────────────
function MarqueeBand() {
  const items   = ["Python", "R", "SQL", "Scikit-learn", "React", "Laravel", "XGBoost", "Pandas", "Shiny", "MySQL", "JavaScript", "NumPy"];
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", background: C.ink, color: C.paper, padding: "12px 0" }}>
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" as const, flexShrink: 0 }}>
            {item} <span style={{ color: C.accent, marginLeft: 40 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Work ─────────────────────────────────────────────────────
function Work() {
  const [open, setOpen]  = useState<string | null>(null);
  const { isMobile }     = useBreakpoint();

  return (
    <section id="work" style={{ padding: isMobile ? "64px 20px" : "100px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="reveal" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40, paddingBottom: 16, borderBottom: "2px solid #0a0a08" }}>
          <div>
            <p style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 6 }}>Selected projects</p>
            <h2 style={{ fontFamily: F.display, fontSize: isMobile ? "clamp(28px,8vw,40px)" : "clamp(32px,5vw,60px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.95 }}>Work</h2>
          </div>
          <span style={{ fontFamily: F.mono, fontSize: 10, color: C.muted }}>{PROJECTS.length} projects</span>
        </div>

        {PROJECTS.map((p: Project) => (
          <div key={p.id}>
            <div className="project-row reveal"
              onClick={() => setOpen(open === p.id ? null : p.id)}
              style={{ padding: isMobile ? "20px 0" : "26px 0", display: "grid", gridTemplateColumns: isMobile ? "36px 1fr auto" : "56px 1fr auto", gap: isMobile ? 12 : 24, alignItems: "start" }}>
              <span style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, paddingTop: 3 }}>{p.id}</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" as const }}>
                  <h3 style={{ fontFamily: F.display, fontSize: isMobile ? 16 : "clamp(17px,2.2vw,26px)", fontWeight: 700, letterSpacing: "-0.02em" }}>{p.title}</h3>
                  {!isMobile && <span style={{ fontFamily: F.mono, fontSize: 9, padding: "2px 8px", border: "1px solid rgba(10,10,8,0.12)", color: C.muted, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>{p.category}</span>}
                </div>
                {open === p.id && (
                  <div style={{ marginTop: 10, animation: "fadeUp 0.3s ease" }}>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, maxWidth: 560, marginBottom: 14 }}>{p.description}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}>
                      {p.stack.map((s: string) => <span key={s} className="skill-tag">{s}</span>)}
                    </div>
                    <a href={p.link} target="_blank" rel="noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, fontFamily: F.mono, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: C.accent, borderBottom: "1px solid #c8401e", paddingBottom: 2 }}>
                      View on GitHub →
                    </a>
                  </div>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 3 }}>
                {!isMobile && <span style={{ fontFamily: F.mono, fontSize: 10, color: C.muted }}>{p.year}</span>}
                <span style={{ fontFamily: F.mono, fontSize: 16, color: C.muted, transition: "transform 0.2s", transform: open === p.id ? "rotate(45deg)" : "none", display: "inline-block" }}>+</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────────
function Skills() {
  const groups = ["Data", "Web", "Tools"] as const;
  const gc: Record<string, string> = { Data: C.accent, Web: C.blue, Tools: C.green };
  const { isMobile, isTablet } = useBreakpoint();
  const stacked = isMobile || isTablet;

  return (
    <section id="skills" style={{ padding: isMobile ? "64px 20px" : "100px 48px", background: C.cream, borderTop: "1px solid rgba(10,10,8,0.1)", borderBottom: "1px solid rgba(10,10,8,0.1)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: stacked ? "1fr" : "1fr 2fr", gap: stacked ? 0 : 80, alignItems: "start" }}>
          <div style={{ position: stacked ? "static" : "sticky", top: 80, marginBottom: stacked ? 36 : 0 }}>
            <p style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 6 }}>What I know</p>
            <h2 style={{ fontFamily: F.display, fontSize: isMobile ? "clamp(28px,8vw,40px)" : "clamp(32px,4vw,52px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.95 }}>
              Skills<br />&amp; Tools
            </h2>
            <p style={{ marginTop: 16, fontSize: 13, color: C.muted, lineHeight: 1.7, maxWidth: 320 }}>{SKILLS.length} skills across data science, web and tooling.</p>
          </div>
          <div>
            {groups.map((g) => (
              <div key={g} className="reveal" style={{ marginBottom: 40 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: gc[g], display: "inline-block", flexShrink: 0 }} />
                  <p style={{ fontFamily: F.mono, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: gc[g] }}>{g}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 7 }}>
                  {SKILLS.filter((s: Skill) => s.group === g).map((s: Skill) => (
                    <span key={s.name} className="skill-tag">
                      {s.name}
                      <span style={{ marginLeft: 5, color: gc[g] }}>
                        {"▪".repeat(s.level)}
                        <span style={{ color: "rgba(10,10,8,0.15)" }}>{"▪".repeat(5 - s.level)}</span>
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── About ────────────────────────────────────────────────────
function About() {
  const { isMobile, isTablet } = useBreakpoint();
  const stacked = isMobile || isTablet;

  return (
    <section id="about" style={{ padding: isMobile ? "64px 20px" : "100px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: stacked ? "1fr" : "1fr 1fr", gap: stacked ? 56 : 80 }}>
          <div className="reveal">
            <p style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 6 }}>About me</p>
            <h2 style={{ fontFamily: F.display, fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(28px,4vw,48px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.95, marginBottom: 28 }}>
              The person<br />
              <span style={{ fontStyle: "italic", fontWeight: 400, color: C.muted }}>behind the data</span>
            </h2>
            <p style={{ fontSize: 14, color: C.ink, lineHeight: 1.8, marginBottom: 16 }}>{PROFILE.bio}</p>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>
              The best data science isn't just technically sound — it tells a story non-technical stakeholders can act on. That's the gap I bridge.
            </p>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column" as const, gap: 10 }}>
              {[
                { label: "Email",    value: PROFILE.email,           href: `mailto:${PROFILE.email}` },
                { label: "GitHub",   value: "github.com/johndoe",    href: PROFILE.github },
                { label: "Location", value: PROFILE.location,        href: null },
              ].map(({ label, value, href }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 10, borderBottom: "1px solid rgba(10,10,8,0.1)" }}>
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase" as const, width: 56, flexShrink: 0 }}>{label}</span>
                  {href
                    ? <a href={href} className="hover-accent" style={{ fontFamily: F.mono, fontSize: 11 }}>{value}</a>
                    : <span style={{ fontFamily: F.mono, fontSize: 11 }}>{value}</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="reveal">
            <p style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 6 }}>Education</p>
            <h2 style={{ fontFamily: F.display, fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(28px,4vw,48px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.95, marginBottom: 36 }}>
              Academic<br />
              <span style={{ fontStyle: "italic", fontWeight: 400, color: C.muted }}>background</span>
            </h2>
            {EDUCATION.map((e: Education, i: number) => (
              <div key={i} style={{ marginBottom: 32, paddingLeft: 20, borderLeft: `2px solid ${i === 0 ? C.accent : "rgba(10,10,8,0.15)"}` }}>
                <p style={{ fontFamily: F.mono, fontSize: 9, color: C.muted, letterSpacing: "0.1em", marginBottom: 6, textTransform: "uppercase" as const }}>{e.period}</p>
                <h3 style={{ fontFamily: F.display, fontSize: isMobile ? 17 : 19, fontWeight: 700, marginBottom: 3 }}>{e.degree}</h3>
                <p style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>{e.school}</p>
                <p style={{ fontFamily: F.mono, fontSize: 10, color: C.muted, lineHeight: 1.6 }}>{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────
function Contact() {
  const { isMobile } = useBreakpoint();
  return (
    <footer id="contact" style={{ background: C.ink, color: C.paper, padding: isMobile ? "72px 20px 48px" : "100px 48px 60px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="reveal">
          <p style={{ fontFamily: F.mono, fontSize: 10, color: "rgba(245,240,232,0.45)", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 18 }}>Get in touch</p>
          <a href={`mailto:${PROFILE.email}`}
            style={{ display: "block", fontFamily: F.display, fontSize: isMobile ? "clamp(28px,8vw,44px)" : "clamp(36px,6vw,80px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.92, color: C.paper, marginBottom: 52, transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = C.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.color = C.paper)}>
            Let's build<br />
            <span style={{ fontStyle: "italic", fontWeight: 400 }}>something great.</span>
          </a>
        </div>
        <div style={{ borderTop: "1px solid rgba(245,240,232,0.12)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 16 }}>
          <p style={{ fontFamily: F.display, fontWeight: 700, fontSize: 16 }}>HRP<span style={{ color: C.accent }}>.</span></p>
          <div style={{ display: "flex", gap: isMobile ? 18 : 24 }}>
            {[{ l: "GitHub", h: PROFILE.github }, { l: "LinkedIn", h: PROFILE.linkedin }, { l: "Email", h: `mailto:${PROFILE.email}` }].map(({ l, h }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer"
                style={{ fontFamily: F.mono, fontSize: 10, color: "rgba(245,240,232,0.45)", letterSpacing: "0.1em", textTransform: "uppercase" as const, transition: "color 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = C.paper)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.45)")}>
                {l}
              </a>
            ))}
          </div>
          <p style={{ fontFamily: F.mono, fontSize: 10, color: "rgba(245,240,232,0.28)" }}>© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}

// ── Root ─────────────────────────────────────────────────────
export default function Hportfolio() {
  useReveal();
  return (
    <>
      <Styles />
      <Nav />
      <main>
        <Hero />
        <MarqueeBand />
        <Work />
        <Skills />
        <About />
      </main>
      <Contact />
    </>
  );
}