"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { DeskMouseController } from "./studioMice";
import { enhanceStudioRealism } from "./studioRealism";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  MascotClip,
  SHOWCASE_SCREENS,
  ShowcaseItem,
  STUDIO_BRAND,
  STUDIO_CHAPTERS,
} from "@/config/studio";

interface StudioCanvasProps {
  progressRef: React.MutableRefObject<number>;
  onProgress: (pct: number) => void;
  onReady: () => void;
  onActiveProjectChange: (idx: number) => void;
  onClickProject: (idx: number) => void;
}

function getActiveChapterIndex(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < STUDIO_CHAPTERS.length; i++) {
    if (p <= STUDIO_CHAPTERS[i].end || i === STUDIO_CHAPTERS.length - 1) {
      return i;
    }
  }
  return 0;
}

function shortestAngleDiff(from: number, to: number) {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function createContactShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, "rgba(28, 22, 16, 0.36)");
  grad.addColorStop(0.55, "rgba(28, 22, 16, 0.14)");
  grad.addColorStop(1, "rgba(28, 22, 16, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function createPlaqueTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 1024, 320);
  grad.addColorStop(0, "#D1A665");
  grad.addColorStop(0.5, "#BA8D4B");
  grad.addColorStop(1, "#9E7337");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 320);

  ctx.strokeStyle = "rgba(20, 16, 12, 0.35)";
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 984, 280);

  ctx.fillStyle = "#181410";
  ctx.textAlign = "center";
  ctx.font = "600 66px system-ui, -apple-system, sans-serif";
  ctx.fillText(STUDIO_BRAND.name, 512, 162);

  ctx.font = "500 26px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "rgba(24, 20, 16, 0.78)";
  ctx.fillText("WEB DESIGN & ENGINEERING", 512, 224);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShowcaseTexture(item: ShowcaseItem) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1140;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = item.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Warm radial corner glow inside the artwork
  const glow = ctx.createRadialGradient(840, 220, 40, 840, 220, 560);
  glow.addColorStop(0, `${item.accent}44`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 2;
  for (let x = 128; x < canvas.width; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Accent inner border
  ctx.strokeStyle = item.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

  // Eyebrow
  ctx.fillStyle = item.accent;
  ctx.font = "600 30px system-ui, -apple-system, sans-serif";
  ctx.fillText(item.index, 108, 155);

  // Stylized browser/app preview frame graphic
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(108, 220, canvas.width - 216, 390);
  ctx.fillStyle = item.accent;
  ctx.fillRect(108, 220, canvas.width - 216, 10);

  // Mini stack badges inside preview
  let pillX = 148;
  ctx.font = "500 24px system-ui, -apple-system, sans-serif";
  item.stack.slice(0, 3).forEach((tech) => {
    const w = ctx.measureText(tech).width + 44;
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(pillX, 520, w, 48);
    ctx.fillStyle = item.fg;
    ctx.fillText(tech, pillX + 22, 552);
    pillX += w + 18;
  });

  // Title
  ctx.fillStyle = item.fg;
  ctx.font = "600 76px system-ui, -apple-system, sans-serif";
  ctx.fillText(item.title, 108, 745);

  // Subtitle
  ctx.globalAlpha = 0.82;
  ctx.font = "400 36px system-ui, -apple-system, sans-serif";
  ctx.fillText(item.subtitle, 108, 815);
  ctx.globalAlpha = 1;

  // Bottom click cue
  ctx.fillStyle = item.accent;
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(`${item.tag.toUpperCase()}  ·  CLICK TO INSPECT →`, 108, 1005);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function StudioCanvas({
  progressRef,
  onProgress,
  onReady,
  onActiveProjectChange,
  onClickProject,
}: StudioCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const disposableTextures: THREE.Texture[] = [];
    const screenPlates: THREE.Mesh[] = [];

    const scene = new THREE.Scene();
    const deskMice = new DeskMouseController();
    // MOUSE_PARALLAX
    const camParallax = { x: 0, y: 0, tx: 0, ty: 0 };
    const onParallaxMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      camParallax.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      camParallax.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onParallaxMove, { passive: true });
    scene.background = new THREE.Color("#f3ece1");
    scene.fog = new THREE.Fog("#f3ece1", 20, 44);

    const isPortrait = container.clientWidth < container.clientHeight;
    const camera = new THREE.PerspectiveCamera(
      isPortrait ? 52 : 40,
      container.clientWidth / container.clientHeight,
      0.1,
      70
    );
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // Warm golden-hour boutique gallery lighting
    scene.add(new THREE.HemisphereLight(0xfff6e8, 0xd4c3ad, 1.15));

    const sun = new THREE.DirectionalLight(0xffe6c2, 1.9);
    sun.position.set(-7, 11, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 36;
    sun.shadow.camera.left = -12;
    sun.shadow.camera.right = 12;
    sun.shadow.camera.top = 14;
    sun.shadow.camera.bottom = -16;
    sun.shadow.bias = -0.0004;
    scene.add(sun);

    // Warm gallery accent glow along the showcase wall
    const galleryGlow = new THREE.PointLight(0xffdfb0, 1.4, 14, 1.6);
    galleryGlow.position.set(1.6, 3.2, -5.4);
    scene.add(galleryGlow);

    const mascotPivot = new THREE.Group();
    mascotPivot.position.set(0.85, 0, 5.2);
    mascotPivot.rotation.y = -0.25;
    scene.add(mascotPivot);

    const shadowTex = createContactShadowTexture();
    disposableTextures.push(shadowTex);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.008;
    mascotPivot.add(shadowDisc);

    let mixer: THREE.AnimationMixer | null = null;
    const teammateMixers: THREE.AnimationMixer[] = [];
    const actions: Partial<Record<MascotClip, THREE.AnimationAction>> = {};
    let currentClip: MascotClip | null = null;

    let doorLeft: THREE.Object3D | null = null;
    let doorRight: THREE.Object3D | null = null;
    let doorLeftClosedX = -0.7;
    let doorRightClosedX = 1.1;

    const switchClip = (nextName: MascotClip, timeScale = 1) => {
      const next = actions[nextName] ?? actions.idle;
      if (!next) return;
      next.setEffectiveTimeScale(timeScale);
      if (currentClip === nextName) return;
      const prev = currentClip ? actions[currentClip] : null;
      next.reset().setEffectiveWeight(1).fadeIn(0.22).play();
      prev?.fadeOut(0.22);
      currentClip = nextName;
    };

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    let loadedParts = 0;
    const markPartDone = () => {
      loadedParts += 1;
      onProgress(loadedParts >= 2 ? 100 : 50);
      if (loadedParts >= 2) onReady();
    };

    loader.load(
      "/models/gallery.glb",
      (gltf) => {
        if (cancelled) return;
        const gallery = gltf.scene;
        const maxAniso = renderer.capabilities.getMaxAnisotropy();

        gallery.traverse((obj) => {
        // LAPTOP_HAND_ALIGN
        if ((obj as THREE.Mesh).isMesh && obj.name.toLowerCase().includes("laptop")) {
          obj.position.z -= 0.28;
        }
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            const isGlass =
              mesh.name.includes("Glass") ||
              mesh.name === "DoorLeft" ||
              mesh.name === "DoorRight";
            mesh.castShadow = !isGlass;
            mesh.receiveShadow = true;
          }
        });

        doorLeft = gallery.getObjectByName("DoorLeft") ?? null;
        doorRight = gallery.getObjectByName("DoorRight") ?? null;
        if (doorLeft) doorLeftClosedX = doorLeft.position.x;
        if (doorRight) doorRightClosedX = doorRight.position.x;

        scene.add(gallery);
      enhanceStudioRealism(renderer, scene, gallery);
      deskMice.initFromGallery(scene, gallery);
      window.dispatchEvent(new CustomEvent("studio:load-progress", { detail: 65 }));

        // Engraved bronze exterior plaque
        const plaqueTex = createPlaqueTexture();
        plaqueTex.anisotropy = maxAniso;
        disposableTextures.push(plaqueTex);
        const plaquePlate = new THREE.Mesh(
          new THREE.PlaneGeometry(0.8, 0.24),
          new THREE.MeshStandardMaterial({
            map: plaqueTex,
            roughness: 0.3,
            metalness: 0.65,
          })
        );
        plaquePlate.position.set(2.75, 1.75, 3.655);
        scene.add(plaquePlate);

        // Four clickable museum showcase screens on the deep feature wall
        SHOWCASE_SCREENS.forEach((spec, i) => {
          const tex = createShowcaseTexture(spec);
          tex.anisotropy = maxAniso;
          disposableTextures.push(tex);
          const plate = new THREE.Mesh(
            new THREE.PlaneGeometry(1.2, 1.38),
            new THREE.MeshStandardMaterial({
              map: tex,
              roughness: 0.22,
              metalness: 0.05,
              emissive: new THREE.Color(spec.accent),
              emissiveIntensity: 0.04,
            })
          );
          plate.position.set(3.405, 1.68, spec.wallZ);
          plate.rotation.y = -Math.PI / 2;
          plate.userData.projectIndex = i;
          scene.add(plate);
          screenPlates.push(plate);
        });

        markPartDone();
      },
      undefined,
      (err) => {
        if (cancelled) return;
        console.error("Failed to load /models/gallery.glb:", err);
        markPartDone();
      }
    );

    loader.load(
      "/models/director.glb",
      (gltf) => {
        if (cancelled) return;
        const model = gltf.scene;
        model.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });

        mixer = new THREE.AnimationMixer(model);
        gltf.animations.forEach((clip) => {
          const name = clip.name as MascotClip;
          const action = mixer!.clipAction(clip);
          action.setLoop(THREE.LoopRepeat, Infinity);
          actions[name] = action;
        });

        switchClip("wave");
        mixer.update(0.05);
        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const scale = size.y > 0 ? 1.72 / size.y : 1;
        model.scale.setScalar(scale);
        model.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = scaledBox.getCenter(new THREE.Vector3());
        model.position.set(-center.x, 0, -center.z);
        mascotPivot.add(model);
      window.dispatchEvent(new CustomEvent("studio:load-progress", { detail: 100 }));

        markPartDone();
      },
      undefined,
      (err) => {
        if (cancelled) return;
        console.error("Failed to load /models/director.glb:", err);
        markPartDone();
      }
    );


    // Load seated teammates typing at Desk 1 (Craft Table) & Desk 2 (Consultation Desk)
    const teammates = [
      { url: "/models/designer.glb", pos: [2.45, 0.04, -1.88] as [number, number, number], yaw: 0, timeOffset: 0 },
      { url: "/models/engineer.glb", pos: [2.5, 0.04, -10.76] as [number, number, number], yaw: 0, timeOffset: 1.4 },
    ];

    teammates.forEach((tm) => {
      loader.load(
        tm.url,
        (gltf) => {
          if (cancelled) return;
          const person = gltf.scene;
          person.traverse((obj) => {
            // TEAMMATE_MAT_FIX
            if ((obj as THREE.Mesh).isMesh) {
              const mats = Array.isArray((obj as THREE.Mesh).material) ? ((obj as THREE.Mesh).material as THREE.MeshStandardMaterial[]) : [(obj as THREE.Mesh).material as THREE.MeshStandardMaterial];
              mats.forEach((mt) => { if (!mt) return; mt.transparent = false; mt.depthWrite = true; mt.alphaTest = 0; mt.metalness = 0; mt.roughness = Math.max(mt.roughness ?? 0.72, 0.7); mt.side = THREE.FrontSide; mt.needsUpdate = true; });
            }
            if ((obj as THREE.Mesh).isMesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
          });

          const tMixer = new THREE.AnimationMixer(person);
          if (gltf.animations.length > 0) {
            const act = tMixer.clipAction(gltf.animations[0]);
            act.setLoop(THREE.LoopRepeat, Infinity);
            act.play();
            tMixer.update(tm.timeOffset);
          }
          teammateMixers.push(tMixer);

          // Normalize seated character scale (~1.30m tall while seated) & seat feet cleanly
          person.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(person);
          const size = box.getSize(new THREE.Vector3());
          const scale = size.y > 0 ? 1.32 / size.y : 1;
          person.scale.setScalar(scale);
          person.updateMatrixWorld(true);

          const sBox = new THREE.Box3().setFromObject(person);
          const center = sBox.getCenter(new THREE.Vector3());

          const wrapper = new THREE.Group();
          wrapper.position.set(tm.pos[0], tm.pos[1], tm.pos[2]);
          wrapper.rotation.y = tm.yaw;
          person.position.set(-center.x, 0, -center.z);
          wrapper.add(person);
          scene.add(wrapper);
        deskMice.attachTeammate(wrapper, 1);
        deskMice.attachTeammate(wrapper, 0);
        },
        undefined,
        (err) => {
          if (!cancelled) console.error("Failed to load teammate:", tm.url, err);
        }
      );
    });

    // Interactive raycasting for hovering & clicking any of the 4 3D project frames
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredIdx = -1;

    const hitTestScreens = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(screenPlates, false);
      return hits.length > 0 ? (hits[0].object.userData.projectIndex as number) : -1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const idx = hitTestScreens(e.clientX, e.clientY);
      if (idx !== hoveredIdx) {
        hoveredIdx = idx;
        document.body.style.cursor = idx >= 0 ? "pointer" : "default";
        screenPlates.forEach((p, i) => {
          (p.material as THREE.MeshStandardMaterial).emissiveIntensity =
            i === idx ? 0.16 : 0.04;
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, aside, header, nav")) return;
      const idx = hitTestScreens(e.clientX, e.clientY);
      if (idx >= 0) onClickProject(idx);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("click", onClick);

    const handleResize = () => {
      camera.fov = container.clientWidth < container.clientHeight ? 52 : 40;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let lastTime = performance.now();
    let smoothProgress = 0;
    let stopTimer = 0;
    let doorOpen = 0;
    let lastAutoProject = 0;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      deskMice.update(delta);
      camParallax.x += (camParallax.tx - camParallax.x) * 0.05;
      camParallax.y += (camParallax.ty - camParallax.y) * 0.05;
      lastTime = now;

      const prevProgress = smoothProgress;
      const lerpAlpha = 1 - Math.exp(-7.0 * delta);
      smoothProgress += (progressRef.current - smoothProgress) * lerpAlpha;

      const mascotZ = THREE.MathUtils.lerp(5.2, -10.0, smoothProgress);
      const camZ = mascotZ + 3.8;

      if (doorLeft && doorRight) {
        const shouldOpen = mascotZ < 4.95 && camZ > 2.4;
        const targetOpen = shouldOpen ? 1 : 0;
        doorOpen += (targetOpen - doorOpen) * (1 - Math.exp(-5.0 * delta));
        doorLeft.position.x = doorLeftClosedX - doorOpen * 1.65;
        doorRight.position.x = doorRightClosedX + doorOpen * 1.65;
      }

      // Auto-select nearest project frame as mascot walks past the showcase wall
      let nearest = 0;
      let minDist = Infinity;
      SHOWCASE_SCREENS.forEach((s, idx) => {
        const d = Math.abs(mascotZ - s.wallZ);
        if (d < minDist) {
          minDist = d;
          nearest = idx;
        }
      });
      if (nearest !== lastAutoProject) {
        lastAutoProject = nearest;
        onActiveProjectChange(nearest);
      }

      const camX = THREE.MathUtils.lerp(-0.85, -1.05, smoothProgress);
      const lookX = THREE.MathUtils.lerp(0.8, 1.35, smoothProgress);

      camera.position.set(camX, 1.52, camZ);
      camera.position.x += camParallax.x * 0.08;
      camera.position.y += -camParallax.y * 0.04;
      camera.lookAt(lookX, 1.18, mascotZ - 1.2);

      const dz = mascotZ - mascotPivot.position.z;
      mascotPivot.position.z = mascotZ;
      mascotPivot.position.x = 0.85;

      const speed = Math.abs(dz) / Math.max(delta, 0.001);
      const scrollDelta = smoothProgress - prevProgress;

      if (speed > 0.12) {
        stopTimer = 0;
        const walkYaw = scrollDelta >= 0 ? Math.PI : 0;
        mascotPivot.rotation.y +=
          shortestAngleDiff(mascotPivot.rotation.y, walkYaw) * Math.min(1, delta * 10);
        const clipSpeed = Math.min(1.75, Math.max(0.75, speed * 0.55));
        switchClip("walk", clipSpeed);
      } else {
        stopTimer += delta;
        if (stopTimer > 0.15) {
          const ch = STUDIO_CHAPTERS[getActiveChapterIndex(smoothProgress)];
          mascotPivot.rotation.y +=
            shortestAngleDiff(mascotPivot.rotation.y, ch.mascot.yaw) *
            Math.min(1, delta * 6);
          switchClip(ch.mascot.clip, 1);
        }
      }

      if (mixer) mixer.update(delta);
      teammateMixers.forEach((tm) => tm.update(delta));
      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      document.body.style.cursor = "default";
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onParallaxMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      pmrem.dispose();
      disposableTextures.forEach((tex) => tex.dispose());
      shadowMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onActiveProjectChange, onClickProject, onProgress, onReady, progressRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 h-screen w-screen"
      aria-hidden="true"
    />
  );
}
