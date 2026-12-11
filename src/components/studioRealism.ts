import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function makeNoiseBump(size = 256, contrast = 28): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * contrast * 2;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function makeTravertineFloorMaps(): {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  // Warm limestone / sandstone base
  ctx.fillStyle = "#efe9df";
  ctx.fillRect(0, 0, size, size);

  // Subtle natural stone veining & mineral flecks
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 4 + Math.random() * 26;
    const h = 1 + Math.random() * 2.5;
    ctx.fillStyle =
      Math.random() > 0.5
        ? `rgba(182, 168, 150, ${0.04 + Math.random() * 0.08})`
        : `rgba(255, 252, 246, ${0.06 + Math.random() * 0.08})`;
    ctx.fillRect(x, y, w, h);
  }

  // Crisp architectural 2x2 tile grout joints
  ctx.strokeStyle = "rgba(150, 140, 126, 0.34)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, size / 2 - 3, size / 2 - 3);
  ctx.strokeRect(size / 2 + 1.5, 1.5, size / 2 - 3, size / 2 - 3);
  ctx.strokeRect(1.5, size / 2 + 1.5, size / 2 - 3, size / 2 - 3);
  ctx.strokeRect(size / 2 + 1.5, size / 2 + 1.5, size / 2 - 3, size / 2 - 3);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8, 14);
  map.anisotropy = 8;

  // Matching roughness map (polished stone surface, rougher grout)
  const rc = document.createElement("canvas");
  rc.width = size;
  rc.height = size;
  const rctx = rc.getContext("2d")!;
  rctx.fillStyle = "#5a5a5a"; // ~0.35 roughness sheen
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 600; i++) {
    rctx.fillStyle = `rgba(110, 110, 110, ${0.08 + Math.random() * 0.12})`;
    rctx.fillRect(Math.random() * size, Math.random() * size, 24, 6);
  }
  rctx.strokeStyle = "#e0e0e0"; // matte grout
  rctx.lineWidth = 4;
  rctx.beginPath();
  rctx.moveTo(0, size / 2);
  rctx.lineTo(size, size / 2);
  rctx.moveTo(size / 2, 0);
  rctx.lineTo(size / 2, size);
  rctx.stroke();

  const roughness = new THREE.CanvasTexture(rc);
  roughness.wrapS = roughness.wrapT = THREE.RepeatWrapping;
  roughness.repeat.set(8, 14);

  const bump = makeNoiseBump(256, 18);
  bump.repeat.set(10, 16);

  return { map, bump, roughness };
}

function makeWoodGrainMap(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#dfcbb0";
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const shade = Math.sin(y * 0.08) * 10 + (Math.random() - 0.5) * 14;
    ctx.fillStyle = `rgba(${158 + shade}, ${126 + shade}, ${88 + shade}, 0.18)`;
    ctx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = `rgba(128, 95, 62, ${0.06 + Math.random() * 0.1})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    const y0 = Math.random() * 512;
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(170, y0 + (Math.random() - 0.5) * 18, 340, y0 + (Math.random() - 0.5) * 18, 512, y0);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = 8;
  return tex;
}

export function enhanceStudioRealism(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  gallery: THREE.Object3D
) {
  // 1. Studio HDRI environment reflections (gives real gleam on glass, bronze & stone)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if ("environmentIntensity" in scene) {
    (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.62;
  }
  pmrem.dispose();

  // 2. Subtle warm architectural depth haze
  scene.fog = new THREE.FogExp2(0xf4efe8, 0.016);

  // 3. Procedural PBR surface maps
  const floorMaps = makeTravertineFloorMaps();
  const plasterBump = makeNoiseBump(256, 22);
  const woodMap = makeWoodGrainMap();

  gallery.updateMatrixWorld(true);
  gallery.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return;
    const mesh = obj as THREE.Mesh;
    const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
    if (!mat || !mat.isMeshStandardMaterial) return;

    const name = mesh.name.toLowerCase();
    const box = new THREE.Box3().setFromObject(mesh);
    const size = box.getSize(new THREE.Vector3());

    // Skip custom image faceplates
    if (name.includes("screen") || name.includes("plaque")) {
      mat.envMapIntensity = 1.15;
      return;
    }

    // Floor: polished travertine stone with soft reflections
    if (name.includes("floor") || (box.max.y < 0.08 && size.x > 4 && size.z > 6)) {
      mat.map = floorMaps.map;
      mat.bumpMap = floorMaps.bump;
      mat.bumpScale = 0.005;
      mat.roughnessMap = floorMaps.roughness;
      mat.roughness = 0.85;
      mat.metalness = 0.04;
      mat.envMapIntensity = 0.72;
      mat.needsUpdate = true;
      return;
    }

    // Glass doors & facade: crisp reflective architectural glass
    if (name.includes("glass") || name.includes("door")) {
      if (mat.transparent || mat.opacity < 0.9) {
        mat.roughness = 0.06;
        mat.metalness = 0.12;
        mat.envMapIntensity = 1.5;
        mat.needsUpdate = true;
        return;
      }
    }

    // Oak tabletops, beams & wooden slats: brushed oak wood grain
    if (name.includes("table") || name.includes("desk") || name.includes("slat") || name.includes("beam") || name.includes("wood")) {
      if (box.min.y > 0.6 || name.includes("slat") || name.includes("beam")) {
        mat.map = woodMap;
        mat.bumpMap = plasterBump;
        mat.bumpScale = 0.006;
        mat.roughness = 0.56;
        mat.metalness = 0.04;
        mat.envMapIntensity = 0.75;
        mat.needsUpdate = true;
        return;
      }
    }

    // Metallic bronze / dark aluminum frames & fixtures
    if (mat.metalness > 0.35 || name.includes("frame") || name.includes("lamp") || name.includes("track")) {
      mat.metalness = Math.max(mat.metalness, 0.72);
      mat.roughness = Math.min(mat.roughness, 0.32);
      mat.envMapIntensity = 1.3;
      mat.needsUpdate = true;
      return;
    }

    // Architectural plaster walls: subtle micro-stucco grain that catches gallery light
    if (!mat.map) {
      mat.bumpMap = plasterBump;
      mat.bumpScale = 0.0035;
      mat.roughness = Math.max(mat.roughness, 0.82);
      mat.envMapIntensity = 0.45;
      mat.needsUpdate = true;
    }
  });
}
