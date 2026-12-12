export interface CameraPose {
  position: [number, number, number];
  lookAt: [number, number, number];
}

export type MascotClip = "idle" | "walk" | "wave" | "point" | "present" | "nod";

export interface ShowcaseItem {
  id: string;
  meshName: "Screen_01" | "Screen_02" | "Screen_03" | "Screen_04";
  wallZ: number;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  tag: string;
  bg: string;
  accent: string;
  fg: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface StudioChapter {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  start: number;
  end: number;
  useSolidPanel?: boolean;
  camera: CameraPose;
  mascot: {
    position: [number, number];
    yaw: number;
    clip: MascotClip;
  };
}

export const STUDIO_BRAND = {
  name: "AAKAR STUDIO",
  tagline: "Custom web craft for businesses & brands.",
  accent: "#B87A45",
  whatsappNumber: "918303052580",
  email: "akshayjais2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshayjais/",
  github: "https://github.com/akshayjais2007-ops", // replace before launch
} as const;

export const SCOPE_OPTIONS = [
  "Brand Flagship",
  "3D Scroll Experience",
  "Custom Business Site",
  "Full-Stack Web App",
] as const;

export const TIMELINE_OPTIONS = ["2–3 Weeks", "4–6 Weeks", "Flexible"] as const;

export const SHOWCASE_SCREENS: ShowcaseItem[] = [
  {
    id: "forestta",
    meshName: "Screen_01",
    wallZ: -3.0,
    index: "01 / HOSPITALITY",
    title: "THE FORESTTA",
    subtitle: "Sector 54 · Gurugram",
    summary:
      "Mobile-first editorial scroll-story flagship with frame-sequence motion and tactile dining atmosphere.",
    stack: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    tag: "Client Flagship",
    bg: "#14261C",
    accent: "#D9A85B",
    fg: "#F7F3EA",
  },
  {
    id: "safar",
    meshName: "Screen_02",
    wallZ: -4.65,
    index: "02 / AI WEB APP",
    title: "SAFAR",
    subtitle: "AI Indian Day-Trip Planner",
    summary:
      "Budget-first travel planner with deterministic ₹ ledger verification, OpenStreetMap routing, and realistic transit checks.",
    stack: ["React", "TypeScript", "FastAPI", "Leaflet"],
    tag: "Live Full-Stack App",
    bg: "#11282E",
    accent: "#E89B3C",
    fg: "#F5F2EB",
    liveUrl: "https://safar-travel-planner.onrender.com/",
    repoUrl: "https://github.com/akshayjais2007-ops/safar-travel-planner",
  },
  {
    id: "hostel-connect",
    meshName: "Screen_03",
    wallZ: -6.3,
    index: "03 / PLATFORM",
    title: "HOSTEL CONNECT",
    subtitle: "Campus & Hostel Platform",
    summary:
      "Real-time hostel management and student coordination web app built for fast daily workflows.",
    stack: ["TypeScript", "Vite", "Firebase", "AI Studio"],
    tag: "Community SaaS",
    bg: "#1B2138",
    accent: "#E87A5D",
    fg: "#F6F5F2",
    liveUrl: "https://hostel-connect-4029.ai.studio/",
    repoUrl: "https://github.com/akshayjais2007-ops/hostel-connect-app",
  },
  {
    id: "portfolio-3d",
    meshName: "Screen_04",
    wallZ: -7.95,
    index: "04 / INTERACTIVE 3D",
    title: "3D STUDIO LAB",
    subtitle: "Interactive 3D & Rapid MVPs",
    summary:
      "Interactive 3D web showcase demonstrating custom WebGL engineering, motion direction, and rapid product prototyping.",
    stack: ["Vite", "TypeScript", "Three.js", "3D Design"],
    tag: "Live 3D Experience",
    bg: "#261B17",
    accent: "#D98A4E",
    fg: "#FAF5EE",
    liveUrl: "https://my-portfolio-whw5.onrender.com",
    repoUrl: "https://github.com/akshayjais2007-ops/my-portfolio",
  },
];

export const STUDIO_CHAPTERS: StudioChapter[] = [
  {
    id: "arrival",
    eyebrow: "01 / ARRIVAL",
    title: "Digital flagships built to walk into.",
    body: "Aakar Studio designs and engineers custom, mobile-first websites and web apps for businesses and brands.",
    start: 0, end: 0.15,
    camera: { position: [-0.8, 1.55, 9.2], lookAt: [0.6, 1.25, 3.0] },
    mascot: { position: [0.9, 5.2], yaw: -0.25, clip: "wave" },
  },
  {
    id: "entrance",
    eyebrow: "02 / ENTRANCE",
    title: "Step past the glass.",
    body: "Every scroll is paced like architecture—clear sightlines, warm craft, and motion that serves the story.",
    start: 0.15, end: 0.28,
    camera: { position: [-0.9, 1.55, 5.4], lookAt: [0.9, 1.25, 0.5] },
    mascot: { position: [0.9, 1.8], yaw: -0.35, clip: "idle" },
  },
  {
    id: "craft",
    eyebrow: "03 / THE CRAFT",
    title: "Strategy before pixels.",
    body: "From brand direction and editorial typography to interactive 3D and full-stack apps, every build starts with a blueprint.",
    start: 0.28, end: 0.42,
    camera: { position: [-1.1, 1.6, 2.2], lookAt: [1.3, 1.15, -1.2] },
    mascot: { position: [0.85, -0.8], yaw: 0.45, clip: "point" },
  },
  {
    id: "showcase",
    eyebrow: "04 / SELECTED WORK",
    title: "Walk the showcase wall.",
    body: "Scroll past each frame or click any display on the wall to inspect our work.",
    start: 0.42, end: 0.76,
    useSolidPanel: true,
    camera: { position: [-1.2, 1.55, -1.4], lookAt: [1.6, 1.35, -5.2] },
    mascot: { position: [1.05, -4.6], yaw: -0.45, clip: "present" },
  },
  {
    id: "scope",
    eyebrow: "05 / SCOPE DESK",
    title: "Scoped cleanly. Built in phases.",
    body: "Pick what you're building below—every project is approved one milestone at a time.",
    start: 0.76, end: 0.88,
    useSolidPanel: true,
    camera: { position: [-1.1, 1.5, -5.2], lookAt: [1.2, 1.15, -9.2] },
    mascot: { position: [0.85, -8.4], yaw: -0.35, clip: "nod" },
  },
  {
    id: "contact",
    eyebrow: "06 / START A PROJECT",
    title: "Let's build your flagship.",
    body: "Send your brief straight to Aakar Studio on WhatsApp—we'll reply with direction and next steps.",
    start: 0.88, end: 1,
    useSolidPanel: true,
    camera: { position: [-0.9, 1.5, -6.4], lookAt: [0.9, 1.25, -10.5] },
    mascot: { position: [0.95, -9.8], yaw: -0.3, clip: "wave" },
  },
];
