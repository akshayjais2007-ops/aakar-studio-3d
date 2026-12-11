"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { StudioPreloader, StudioSocialDock, ContactChannelRow, ProjectLightbox, TourControlBar, ScopeDeliverablesPreview, HeroScrollCue } from "./StudioChrome";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  SCOPE_OPTIONS,
  SHOWCASE_SCREENS,
  STUDIO_BRAND,
  STUDIO_CHAPTERS,
  TIMELINE_OPTIONS,
} from "@/config/studio";
import { StudioCanvas } from "./StudioCanvas";

gsap.registerPlugin(ScrollTrigger);

export function StudioExperience() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [textVisible, setTextVisible] = useState(true);
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);

  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [pinnedProjectIdx, setPinnedProjectIdx] = useState<number | null>(null);

  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Brand Flagship",
  ]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>("2–3 Weeks");

  const handleReady = useCallback(() => setReady(true), []);
  const handleAutoProject = useCallback((idx: number) => {
    setActiveProjectIdx(idx);
  }, []);

  const handleClickProject = useCallback((idx: number) => {
    setPinnedProjectIdx(idx);
    setActiveProjectIdx(idx);
  }, []);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const whatsappUrl = useMemo(() => {
    const msg = `Hi Aakar Studio! I'd like to discuss a project:\n• Scope: ${selectedScopes.join(", ")}\n• Timeline: ${selectedTimeline}`;
    return `https://wa.me/${STUDIO_BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [selectedScopes, selectedTimeline]);

  const jumpToChapter = (idx: number) => {
    setPinnedProjectIdx(null);
    const ch = STUDIO_CHAPTERS[idx];
    const targetP = idx === 0 ? 0 : ch.start + (ch.end - ch.start) * 0.25;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetY = targetP * maxScroll;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const trigger = ScrollTrigger.create({
      trigger: scrollTrackRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (p >= 0.42 && p < 0.76) {
          const equalIdx = Math.min(3, Math.max(0, Math.floor(((p - 0.42) / 0.34) * 4)));
          setActiveProjectIdx(equalIdx);
        }
        progressRef.current = p;

        const idx = STUDIO_CHAPTERS.findIndex(
          (ch, i) => p <= ch.end || i === STUDIO_CHAPTERS.length - 1
        );
        const safeIdx = idx === -1 ? 0 : idx;
        setActiveIndex((prev) => {
          if (prev !== safeIdx) setPinnedProjectIdx(null);
          return prev === safeIdx ? prev : safeIdx;
        });

        const ch = STUDIO_CHAPTERS[safeIdx];
        const localT = (p - ch.start) / Math.max(0.001, ch.end - ch.start);
        const isHolding = safeIdx === STUDIO_CHAPTERS.length - 1 || localT < 0.85;
        setTextVisible((prev) => (prev === isHolding ? prev : isHolding));
      },
    });

    return () => {
      trigger.kill();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const chapter = STUDIO_CHAPTERS[activeIndex];
  const showingProject =
    pinnedProjectIdx !== null
      ? SHOWCASE_SCREENS[pinnedProjectIdx]
      : chapter.id === "showcase"
      ? SHOWCASE_SCREENS[activeProjectIdx]
      : null;

  return (
    <>
      <StudioPreloader />
      <StudioSocialDock />
      <TourControlBar />
      <HeroScrollCue />
      <ProjectLightbox />
      {!ready && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f3ece1] text-[#181614]">
          <p className="text-xs tracking-[0.28em] uppercase text-[#5c5246]">
            {STUDIO_BRAND.name}
          </p>
          <div className="mt-4 h-[2px] w-44 overflow-hidden bg-[#d8ccb8]">
            <div
              className="h-full bg-[#b87a45] transition-all duration-200"
              style={{ width: `${loadPct}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs text-[#5c5246]">
            Entering studio... {loadPct}%
          </p>
        </div>
      )}

      <StudioCanvas
        progressRef={progressRef}
        onProgress={setLoadPct}
        onReady={handleReady}
        onActiveProjectChange={handleAutoProject}
        onClickProject={handleClickProject}
      />

      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5 md:px-12">
        <button
          onClick={() => jumpToChapter(0)}
          className="text-xs font-semibold tracking-[0.26em] uppercase text-[#181614]"
        >
          {STUDIO_BRAND.name}
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => jumpToChapter(4)}
            className="hidden rounded-full border border-[#d6c9b4] bg-[#f7f1e7]/90 px-3.5 py-2 text-xs text-[#5c5246] transition hover:border-[#181614] hover:text-[#181614] sm:inline-flex"
          >
            Brief · {selectedScopes.length}{" "}
            {selectedScopes.length === 1 ? "item" : "items"}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#181614] px-4 py-2 text-xs font-medium tracking-wide text-[#f7f1e7] transition hover:bg-[#332c24]"
          >
            Start a Project
          </a>
        </div>
      </header>

      <nav
        aria-label="Studio chapters"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {STUDIO_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            onClick={() => jumpToChapter(idx)}
            title={ch.eyebrow}
            className="group flex items-center justify-end gap-2"
          >
            <span
              className={`h-2 rounded-full transition-all ${
                activeIndex === idx
                  ? "w-6 bg-[#b87a45]"
                  : "w-2 bg-[#c2b5a2] group-hover:bg-[#181614]"
              }`}
            />
          </button>
        ))}
      </nav>

      <aside className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex w-full px-4 md:inset-x-auto md:top-0 md:bottom-0 md:left-0 md:h-screen md:w-[440px] md:items-center md:px-12">
        <div
          className={`pointer-events-auto transition-opacity duration-300 ${
            textVisible || pinnedProjectIdx !== null ? "opacity-100" : "opacity-0"
          } ${
            chapter.useSolidPanel || pinnedProjectIdx !== null
              ? "w-full rounded-2xl border border-[#d9ccb8] bg-[#f7f1e7]/95 p-5 shadow-md backdrop-blur-sm md:p-6"
              : "w-full rounded-2xl border border-[#d9ccb8]/80 bg-[#f7f1e7]/90 p-5 backdrop-blur-sm md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none"
          }`}
        >
          {showingProject ? (
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#b87a45]">
                  {showingProject.index}
                </p>
                {pinnedProjectIdx !== null && (
                  <button
                    onClick={() => setPinnedProjectIdx(null)}
                    className="text-xs text-[#6e6255] hover:text-[#181614]"
                  >
                    Close ×
                  </button>
                )}
              </div>

              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[#181614] md:text-3xl">
                {showingProject.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#7a6d5e]">
                {showingProject.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4f463d]">
                {showingProject.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {showingProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#d9ccb8] bg-white/80 px-2.5 py-1 text-[11px] font-medium text-[#3d352d]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {showingProject.liveUrl && (
                  <a
                    href={showingProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#181614] px-4 py-2 text-xs font-medium text-[#f7f1e7] transition hover:bg-[#b87a45]"
                  >
                    View Live ↗
                  </a>
                )}
                {showingProject.repoUrl && (
                  <a
                    href={showingProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#181614]/25 bg-white px-4 py-2 text-xs font-medium text-[#181614] transition hover:border-[#181614]"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>

              {/* 4 quick frame switcher pills synced with the 3D wall */}
              <div className="mt-5 flex items-center gap-1.5 border-t border-[#e2d6c3] pt-3.5">
                {SHOWCASE_SCREENS.map((proj, idx) => (
                  <button
                    key={proj.id}
                    onClick={() => handleClickProject(idx)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                      showingProject.id === proj.id
                        ? "bg-[#b87a45] text-white"
                        : "bg-white/70 text-[#5c5246] hover:bg-white"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
                <span className="ml-auto text-[11px] text-[#7a6d5e]">
                  Click any 3D frame
                </span>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#b87a45]">
                {chapter.eyebrow}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-light tracking-tight text-[#181614] md:text-4xl">
                {chapter.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#5c5246] md:text-base">
                {chapter.body}
              </p>

              {chapter.id === "scope" && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          onClick={() => toggleScope(scope)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? "bg-[#181614] text-[#f7f1e7]"
                              : "border border-[#d9ccb8] bg-white text-[#181614] hover:border-[#181614]"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#5c5246]">
                      Timeline:
                    </span>
                    {TIMELINE_OPTIONS.map((tl) => (
                      <button
                        key={tl}
                        onClick={() => setSelectedTimeline(tl)}
                        className={`rounded-full px-2.5 py-1 text-[11px] transition ${
                          selectedTimeline === tl
                            ? "bg-[#b87a45] text-white"
                            : "border border-[#d9ccb8] bg-white text-[#5c5246]"
                        }`}
                      >
                        {tl}
                      </button>
                    ))}
                  </div>
                <ScopeDeliverablesPreview scopes={selectedScopes} timeline={selectedTimeline} />
                </div>
              )}

              {chapter.id === "contact" && (
                <div className="mt-5 space-y-3 border-t border-[#e2d6c3] pt-4">
                  <div className="text-xs text-[#5c5246]">
                    <span className="font-medium text-[#181614]">Selected:</span>{" "}
                    {selectedScopes.join(", ")} · {selectedTimeline}
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#181614] px-5 py-2.5 text-xs font-medium tracking-wide text-[#f7f1e7] transition hover:bg-[#b87a45]"
                  >
                    Send Brief on WhatsApp →
                  </a>
                <ContactChannelRow briefText={`Hi Aakar Studio! I am looking to build: ${selectedScopes.join(", ")} (Timeline: ${selectedTimeline}).`} />
                </div>
              )}
            </div>
          )}
        </div>
      </aside>

      <div ref={scrollTrackRef} className="relative z-10 h-[1200vh] w-full" />
    </>
  );
}
