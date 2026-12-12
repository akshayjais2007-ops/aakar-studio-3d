"use client";

import { useEffect, useState } from "react";

const LINKS = {
  email: "akshayjais2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshayjais/",
  github: "https://github.com/akshayjais2007-ops",
};

export function StudioPreloader() {
  const [progress, setProgress] = useState(18);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onProgress = (e: Event) => {
      const pct = Number((e as CustomEvent<number>).detail ?? 100);
      setProgress((prev) => Math.max(prev, Math.min(100, pct)));
      if (pct >= 100) {
        setTimeout(() => setDone(true), 320);
      }
    };
    window.addEventListener("studio:load-progress", onProgress);
    // Safety release so preloader never blocks on slow or cached loads
    const safety = setTimeout(() => {
      setProgress(100);
      setTimeout(() => setDone(true), 250);
    }, 2600);

    return () => {
      window.removeEventListener("studio:load-progress", onProgress);
      clearTimeout(safety);
    };
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f6f1e9] transition-all duration-700 ${
        done ? "pointer-events-none opacity-0 -translate-y-3" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4 px-6">
        <span className="text-[11px] font-semibold tracking-[0.28em] text-[#8c6b4f] uppercase">
          Entering Studio
        </span>
        <h2 className="font-serif text-3xl tracking-tight text-[#1c2122] sm:text-4xl">
          AAKAR STUDIO
        </h2>
        <div className="mt-1 h-[2px] w-48 overflow-hidden rounded-full bg-[#1c2122]/12">
          <div
            className="h-full bg-[#b8734b] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[11px] tabular-nums tracking-[0.18em] text-[#1c2122]/55">
          {progress}%
        </span>
      </div>
    </div>
  );
}

export function StudioSocialDock() {
  return (
    <div className="fixed bottom-4 right-5 z-30 hidden items-center gap-1.5 rounded-full border border-[#1c2122]/12 bg-[#fbf8f3]/85 px-2.5 py-1.5 shadow-sm backdrop-blur-md md:flex">
      <a
        href={`mailto:${LINKS.email}?subject=${encodeURIComponent("Project Inquiry — Aakar Studio")}`}
        className="rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#1c2122]/75 transition hover:bg-[#1c2122] hover:text-[#fbf8f3]"
      >
        Gmail
      </a>
      <span className="text-[#1c2122]/20">·</span>
      <a
        href={LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#1c2122]/75 transition hover:bg-[#1c2122] hover:text-[#fbf8f3]"
      >
        LinkedIn
      </a>
      <span className="text-[#1c2122]/20">·</span>
      <a
        href={LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#1c2122]/75 transition hover:bg-[#1c2122] hover:text-[#fbf8f3]"
      >
        GitHub
      </a>
    </div>
  );
}

export function ContactChannelRow({ briefText }: { briefText: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard denial
    }
  };

  const mailHref = `mailto:${LINKS.email}?subject=${encodeURIComponent(
    "Project Inquiry — Aakar Studio"
  )}&body=${encodeURIComponent(briefText)}`;

  return (
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex items-center gap-2 rounded-xl border border-emerald-700/15 bg-emerald-50/70 px-3 py-2 text-[11px] text-[#1c2122]/85">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
        <span><strong className="font-semibold text-[#1c2122]">Direct reply from Akshay Jaiswal</strong> · Founder, Gurugram (usually under 2 hrs)</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="w-full rounded-full border border-[#1c2122]/20 bg-white/70 px-4 py-2 text-xs font-medium text-[#1c2122] transition hover:border-[#1c2122] hover:bg-white"
      >
        {copied ? "Brief Copied ✓" : "Copy Brief to Clipboard"}
      </button>
      <div className="grid grid-cols-3 gap-1.5">
        <a
          href={mailHref}
          className="flex items-center justify-center rounded-full border border-[#1c2122]/15 bg-[#fbf8f3] px-2.5 py-1.5 text-[11px] font-medium text-[#1c2122]/85 transition hover:border-[#b8734b] hover:text-[#b8734b]"
        >
          Gmail
        </a>
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-full border border-[#1c2122]/15 bg-[#fbf8f3] px-2.5 py-1.5 text-[11px] font-medium text-[#1c2122]/85 transition hover:border-[#b8734b] hover:text-[#b8734b]"
        >
          LinkedIn
        </a>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-full border border-[#1c2122]/15 bg-[#fbf8f3] px-2.5 py-1.5 text-[11px] font-medium text-[#1c2122]/85 transition hover:border-[#b8734b] hover:text-[#b8734b]"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}

export interface LightboxProject {
  index: number;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const LIGHTBOX_PROJECTS: LightboxProject[] = [
  {
    index: 0,
    kicker: "01 / HOSPITALITY",
    title: "THE FORESTTA",
    subtitle: "Sector 54 · Gurugram",
    description:
      "Mobile-first editorial scroll-story flagship with frame-sequence motion, table reservation flow, and warm botanical dining atmosphere.",
    stack: ["Next.js", "GSAP", "Lenis", "Tailwind"],
  },
  {
    index: 1,
    kicker: "02 / AI WEB APP",
    title: "SAFAR",
    subtitle: "AI Indian Day-Trip Planner",
    description:
      "Budget-first Indian travel planner with deterministic ₹ ledger verification, OpenStreetMap routing, and realistic transit checks.",
    stack: ["React", "TypeScript", "FastAPI", "Leaflet"],
    liveUrl: "https://safar-travel-planner.onrender.com/",
    githubUrl: "https://github.com/akshayjais2007-ops/safar-travel-planner",
  },
  {
    index: 2,
    kicker: "03 / PLATFORM",
    title: "HOSTEL CONNECT",
    subtitle: "Campus Community Platform",
    description:
      "Unified student hostel platform with live notices, roommate matching, maintenance requests, and real-time resident chat.",
    stack: ["TypeScript", "Vite", "Firebase", "Tailwind"],
    liveUrl: "https://hostel-connect-4029.ai.studio/",
    githubUrl: "https://github.com/akshayjais2007-ops/hostel-connect-app",
  },
  {
    index: 3,
    kicker: "04 / INTERACTIVE 3D",
    title: "3D STUDIO LAB",
    subtitle: "Interactive WebGL Portfolio",
    description:
      "Custom WebGL architectural showcase built with Vite and TypeScript, pairing spatial camera motion with editorial typography.",
    stack: ["Three.js", "TypeScript", "Vite", "WebGL"],
    liveUrl: "https://my-portfolio-whw5.onrender.com",
    githubUrl: "https://github.com/akshayjais2007-ops/my-portfolio",
  },
];

export function ProjectLightbox() {
  const [active, setActive] = useState<LightboxProject | null>(null);

  useEffect(() => {
    const onOpen = async (e: Event) => {
      const idx = Number((e as CustomEvent<number>).detail ?? 0);
      const proj = LIGHTBOX_PROJECTS[idx];
      if (proj) {
        setActive(proj);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("studio:open-project", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("studio:open-project", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!active) return null;

  const waHref = `https://wa.me/918303052580?text=${encodeURIComponent(
    `Hi Aakar Studio! I loved "${active.title}" in your 3D studio and want to build something similar.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141819]/70 p-4 backdrop-blur-md"
      onClick={() => setActive(null)}
    >
      <div
        className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-[#c89b6e]/30 bg-[#fbf8f3] shadow-2xl md:grid-cols-[1.05fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setActive(null)}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#1c2122]/10 text-sm text-[#1c2122] transition hover:bg-[#1c2122] hover:text-white"
        >
          ✕
        </button>

        <div className="bg-[#1a2021] p-4 flex items-center justify-center">
          <img
            src={`/projects/screen-0${active.index + 1}.png`}
            alt={active.title}
            className="max-h-[70vh] w-full rounded-xl object-contain shadow-lg"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#b8734b] uppercase">
              {active.kicker}
            </p>
            <h3 className="mt-2 font-serif text-2xl text-[#1c2122] sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#1c2122]/60">{active.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#1c2122]/80">
              {active.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#1c2122]/12 bg-white px-2.5 py-1 text-[11px] font-medium text-[#1c2122]/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-[#1c2122] px-4 py-2.5 text-center text-xs font-semibold text-[#fbf8f3] transition hover:bg-[#b8734b]"
            >
              Build Something Like This →
            </a>
            {(active.liveUrl || active.githubUrl) && (
              <div className="grid grid-cols-2 gap-2">
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#1c2122]/18 px-3 py-2 text-center text-xs font-medium text-[#1c2122] transition hover:border-[#1c2122]"
                  >
                    View Live ↗
                  </a>
                )}
                {active.githubUrl && (
                  <a
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#1c2122]/18 px-3 py-2 text-center text-xs font-medium text-[#1c2122] transition hover:border-[#1c2122]"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TourControlBar() {
  const [touring, setTouring] = useState(false);
  const [showWhy, setShowWhy] = useState(false);

  useEffect(() => {
    if (!touring) return;

    let rafId = 0;
    let last = performance.now();
    const stopTour = () => setTouring(false);

    window.addEventListener("wheel", stopTour, { passive: true });
    window.addEventListener("touchstart", stopTour, { passive: true });
    window.addEventListener("keydown", stopTour);

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 6) {
        setTouring(false);
        return;
      }
      window.scrollTo(0, Math.min(maxScroll, window.scrollY + 340 * dt));
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopTour);
      window.removeEventListener("touchstart", stopTour);
      window.removeEventListener("keydown", stopTour);
    };
  }, [touring]);

  const jumpToWork = () => {
    setTouring(false);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const startY = window.scrollY;
    const targetY = maxScroll * 0.56;
    const startTime = performance.now();
    const duration = 900;
    const animate = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo(0, startY + (targetY - startY) * ease);
      if (t < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  };

  const toggleTour = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (!touring && window.scrollY >= maxScroll - 40) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setTouring((v) => !v);
  };

  return (
    <>
      <nav
        aria-label="Quick studio navigation"
        className="fixed top-4 left-1/2 z-[60] pointer-events-auto hidden -translate-x-1/2 items-center gap-1 rounded-full border border-[#1c2122]/12 bg-[#fbf8f3]/88 px-2 py-1 shadow-sm backdrop-blur-md md:flex"
      >
        <button
          type="button"
          onClick={jumpToWork}
          className="rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-[#1c2122]/80 transition hover:bg-[#1c2122]/8 hover:text-[#1c2122]"
        >
          Work
        </button>
        <button
          type="button"
          onClick={() => setShowWhy((v) => !v)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-wide transition ${
            showWhy
              ? "bg-[#1c2122] text-[#fbf8f3]"
              : "text-[#1c2122]/80 hover:bg-[#1c2122]/8 hover:text-[#1c2122]"
          }`}
        >
          Why Aakar
        </button>
        <button
          type="button"
          onClick={toggleTour}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide transition ${
            touring
              ? "bg-[#b8734b] text-white"
              : "bg-[#1c2122] text-[#fbf8f3] hover:bg-[#b8734b]"
          }`}
        >
          <span>{touring ? "Pause Tour" : "Auto-Tour"}</span>
          <span className="text-[9px]">{touring ? "❚❚" : "▶"}</span>
        </button>
      </nav>

      {showWhy && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#141819]/30 pt-20 px-4 backdrop-blur-[2px]"
          onClick={() => setShowWhy(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#c89b6e]/35 bg-[#fbf8f3] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#b8734b] uppercase">
                Studio Guarantees
              </span>
              <button
                type="button"
                onClick={() => setShowWhy(false)}
                className="text-xs text-[#1c2122]/50 hover:text-[#1c2122]"
              >
                ✕
              </button>
            </div>
            <h3 className="mt-1.5 font-serif text-xl text-[#1c2122]">
              Built like a flagship, never a template.
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#1c2122]/80">
              <li className="rounded-xl border border-[#1c2122]/10 bg-white/80 p-3">
                <strong className="block text-[#1c2122]">100% Custom Code</strong>
                Engineered from scratch in Next.js, TypeScript &amp; WebGL—zero WordPress or Wix templates.
              </li>
              <li className="rounded-xl border border-[#1c2122]/10 bg-white/80 p-3">
                <strong className="block text-[#1c2122]">Phase-by-Phase Approvals</strong>
                You review and sign off on direction, design, and staging milestones before launch.
              </li>
              <li className="rounded-xl border border-[#1c2122]/10 bg-white/80 p-3">
                <strong className="block text-[#1c2122]">Full Code Ownership</strong>
                Clean GitHub handoff, fast static hosting, and zero monthly agency lock-in.
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export function ScopeDeliverablesPreview({
  scopes,
  timeline,
}: {
  scopes: string[];
  timeline: string;
}) {
  const joined = scopes.join(" ").toLowerCase();
  const deliverables = [
    "Custom mobile-first UI & responsive build",
    "Speed, SEO & WhatsApp/LinkedIn share setup",
  ];
  if (joined.includes("3d") || joined.includes("scroll")) {
    deliverables.push("Interactive 3D scene & GSAP scroll choreography");
  }
  if (joined.includes("app") || joined.includes("full-stack")) {
    deliverables.push("Backend API, database & auth architecture");
  }
  if (joined.includes("brand") || joined.includes("flagship")) {
    deliverables.push("Editorial art direction & bespoke typography");
  }
  deliverables.push("100% source code & GitHub ownership");

  return (
    <div className="mt-4 rounded-2xl border border-[#c89b6e]/30 bg-[#1c2122]/[0.03] p-3.5">
      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#8c6b4f] uppercase">
        <span>Included in Your Build</span>
        <span>{timeline}</span>
      </div>
      <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[#1c2122]/80">
        {deliverables.slice(0, 4).map((item) => (
          <li key={item} className="flex items-start gap-1.5">
            <span className="mt-0.5 text-[#b8734b]">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#1c2122]/10 pt-2 text-[10px] font-medium text-[#1c2122]/65">
        <span>Zero Templates</span>
        <span>·</span>
        <span>Phase Approvals</span>
        <span>·</span>
        <span>Full Ownership</span>
      </div>
    </div>
  );
}

export function HeroScrollCue() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 70);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed bottom-5 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-[#1c2122]/12 bg-[#fbf8f3]/88 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#1c2122]/75 shadow-sm backdrop-blur-md">
        <span>Scroll to walk inside</span>
        <span className="animate-bounce text-[#b8734b]">↓</span>
      </div>
    </div>
  );
}
