import * as THREE from "three";

interface MouseUnit {
  padPos: THREE.Vector3;
  mouseGroup: THREE.Group;
  handBone: THREE.Object3D | null;
  targetX: number;
  targetZ: number;
}

function createNameplateTexture(kicker: string, role: string, specialty: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 340;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#1c2122";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#c89b6e";
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  ctx.fillStyle = "#d9a97a";
  ctx.font = "600 34px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(kicker.toUpperCase(), canvas.width / 2, 86);

  ctx.fillStyle = "#f7f3eb";
  ctx.font = "700 76px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.fillText(role.toUpperCase(), canvas.width / 2, 174);

  ctx.fillStyle = "#b7c0be";
  ctx.font = "500 36px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.fillText(specialty, canvas.width / 2, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createBrandWallTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1360;
  const ctx = c.getContext("2d")!;

  // Deep forest-charcoal background
  ctx.fillStyle = "#1a2021";
  ctx.fillRect(0, 0, c.width, c.height);

  // Inner brushed-bronze border
  ctx.strokeStyle = "#c89b6e";
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, c.width - 84, c.height - 84);

  // Kicker
  ctx.fillStyle = "#d9a97a";
  ctx.font = "600 30px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("AAKAR STUDIO  ·  GURUGRAM", 96, 138);

  // Bronze accent rule
  ctx.fillStyle = "#c89b6e";
  ctx.fillRect(96, 168, 120, 4);

  // Editorial display headline
  ctx.fillStyle = "#f6f1e8";
  ctx.font = "700 108px Georgia, 'Times New Roman', serif";
  const lines = ["Digital", "flagships", "built to", "walk into."];
  lines.forEach((line, idx) => {
    ctx.fillText(line, 96, 305 + idx * 124);
  });

  // Subcopy
  ctx.fillStyle = "#b8c1be";
  ctx.font = "400 34px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.fillText("Custom web architecture for", 96, 785);
  ctx.fillText("businesses & brands.", 96, 832);

  // 3 Pillars
  const pillars = [
    ["01", "BRAND & UI", "Editorial identity & systems"],
    ["02", "3D & MOTION", "Scroll-driven WebGL worlds"],
    ["03", "ENGINEERING", "Fast Next.js & full-stack"],
  ];

  pillars.forEach(([num, title, desc], i) => {
    const y = 920 + i * 120;
    ctx.strokeStyle = "rgba(200, 155, 110, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, y);
    ctx.lineTo(c.width - 96, y);
    ctx.stroke();

    ctx.fillStyle = "#d9a97a";
    ctx.font = "600 28px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    ctx.fillText(num, 96, y + 52);

    ctx.fillStyle = "#f6f1e8";
    ctx.font = "700 34px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    ctx.fillText(title, 170, y + 52);

    ctx.fillStyle = "#9aa6a3";
    ctx.font = "400 28px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    ctx.fillText(desc, 170, y + 92);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createProcessBoardTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1360;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#1a2021";
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = "#c89b6e";
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, c.width - 84, c.height - 84);

  ctx.fillStyle = "#d9a97a";
  ctx.font = "600 30px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("HOW WE WORK  ·  3 PHASES", 96, 138);

  ctx.fillStyle = "#c89b6e";
  ctx.fillRect(96, 168, 120, 4);

  ctx.fillStyle = "#f6f1e8";
  ctx.font = "700 84px Georgia, 'Times New Roman', serif";
  ctx.fillText("From brief", 96, 286);
  ctx.fillText("to launch.", 96, 382);

  const steps = [
    ["01", "BLUEPRINT", "Scope, user flow, art direction", "& clear milestone approval."],
    ["02", "CRAFT", "Bespoke UI, interactive 3D,", "motion & responsive build."],
    ["03", "LAUNCH", "Performance QA, static-fast", "deployment & full handoff."],
  ];

  steps.forEach(([num, title, line1, line2], i) => {
    const y = 485 + i * 245;

    // Step card container
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fillRect(96, y, c.width - 192, 200);
    ctx.strokeStyle = "rgba(200, 155, 110, 0.42)";
    ctx.lineWidth = 2;
    ctx.strokeRect(96, y, c.width - 192, 200);

    // Step number badge
    ctx.fillStyle = "#d9a97a";
    ctx.font = "700 30px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    ctx.fillText(`${num}  /  ${title}`, 136, y + 66);

    ctx.fillStyle = "#e7e1d6";
    ctx.font = "400 34px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    ctx.fillText(line1, 136, y + 122);
    ctx.fillText(line2, 136, y + 166);
  });

  // Footer strip
  ctx.fillStyle = "#d9a97a";
  ctx.font = "600 26px -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  ctx.fillText("FIXED MILESTONES  ·  ZERO TEMPLATES", 96, 1268);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function buildFramedBackBoard(
  tex: THREE.CanvasTexture,
  x: number,
  y: number,
  wallZ: number,
  addPaleBacking: boolean
): THREE.Group {
  const group = new THREE.Group();

  // Optional matching pale peach architectural backing panel
  if (addPaleBacking) {
    const paleMat = new THREE.MeshStandardMaterial({
      color: 0xf1dfd2,
      roughness: 0.92,
      metalness: 0.0,
    });
    const palePanel = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.75, 0.018), paleMat);
    palePanel.position.set(x, 1.55, wallZ + 0.01);
    palePanel.receiveShadow = true;
    group.add(palePanel);
  }

  // Brushed-bronze frame backing
  const boardW = 1.12;
  const boardH = 1.48;
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xc89b6e,
    roughness: 0.36,
    metalness: 0.65,
  });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(boardW + 0.06, boardH + 0.06, 0.032), bronzeMat);
  frame.position.set(x, y, wallZ + 0.036);
  frame.castShadow = true;
  group.add(frame);

  // High-DPI artwork face
  const faceMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: tex,
    emissiveIntensity: 0.14,
    roughness: 0.48,
    metalness: 0.05,
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), faceMat);
  face.position.set(x, y, wallZ + 0.054);
  group.add(face);

  return group;
}

function createLaptopScreenTexture(kind: "figma" | "vscode"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d")!;

  if (kind === "figma") {
    ctx.fillStyle = "#1e1e1e";
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = "#2c2c2c";
    ctx.fillRect(0, 0, 512, 24);
    ctx.fillRect(0, 24, 78, 296);
    ctx.fillRect(426, 24, 86, 296);

    ctx.fillStyle = "#f6efe4";
    ctx.fillRect(112, 54, 282, 224);
    ctx.fillStyle = "#1f2627";
    ctx.fillRect(130, 74, 120, 14);
    ctx.fillStyle = "#c87d55";
    ctx.fillRect(130, 98, 72, 6);
    ctx.fillStyle = "#2f3a3b";
    ctx.fillRect(130, 122, 246, 86);
    ctx.fillStyle = "#d9a97a";
    ctx.fillRect(146, 140, 88, 50);
    ctx.fillStyle = "#5c7570";
    ctx.fillRect(248, 140, 110, 50);
    ctx.strokeStyle = "#4d9eff";
    ctx.lineWidth = 2;
    ctx.strokeRect(128, 120, 250, 90);
  } else {
    ctx.fillStyle = "#151921";
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = "#1e2430";
    ctx.fillRect(0, 0, 512, 22);
    ctx.fillRect(0, 22, 68, 298);

    const colors = ["#7aa2f7", "#bb9af7", "#9ece6a", "#e0af68", "#7dcfff", "#c0caf5"];
    for (let row = 0; row < 14; row++) {
      const y = 38 + row * 18;
      const indent = (row % 4) * 14;
      ctx.fillStyle = colors[row % colors.length];
      ctx.fillRect(88 + indent, y, 42 + ((row * 37) % 70), 7);
      ctx.fillStyle = colors[(row + 2) % colors.length];
      ctx.fillRect(148 + indent + ((row * 19) % 40), y, 54 + ((row * 29) % 90), 7);
    }
    ctx.fillStyle = "#11141b";
    ctx.fillRect(68, 252, 444, 68);
    ctx.fillStyle = "#9ece6a";
    ctx.fillRect(84, 270, 120, 6);
    ctx.fillStyle = "#7dcfff";
    ctx.fillRect(84, 286, 180, 6);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildDeskNameplate(
  kicker: string,
  role: string,
  specialty: string,
  pos: THREE.Vector3,
  yaw: number
): THREE.Group {
  const group = new THREE.Group();

  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xc89b6e,
    roughness: 0.35,
    metalness: 0.65,
  });
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1c2122,
    roughness: 0.55,
    metalness: 0.15,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.014, 0.085), bronzeMat);
  base.position.set(0, 0.007, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const tilt = -0.32;
  const plateW = 0.40;
  const plateH = 0.132;
  const backing = new THREE.Mesh(new THREE.BoxGeometry(plateW, plateH, 0.014), bodyMat);
  backing.position.set(0, 0.072, 0);
  backing.rotation.x = tilt;
  backing.castShadow = true;
  group.add(backing);

  const tex = createNameplateTexture(kicker, role, specialty);
  const faceMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: tex,
    emissiveIntensity: 0.18,
    roughness: 0.45,
    metalness: 0.05,
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(plateW - 0.006, plateH - 0.006), faceMat);
  face.position.set(0, 0.072 + Math.sin(-tilt) * 0.0085, Math.cos(-tilt) * 0.0085);
  face.rotation.x = tilt;
  group.add(face);

  group.position.copy(pos);
  group.rotation.y = yaw;
  return group;
}

export class DeskMouseController {
  private units: MouseUnit[] = [];
  private tmpVec = new THREE.Vector3();
  private sceneRef: THREE.Scene | null = null;
  private screensUpgraded = false;
  private frameMeshes: THREE.Mesh[] = [];
  private baseFrameXs: number[] = [];
  private hoveredFrame = -1;
  private dustPoints: THREE.Points | null = null;
  private dustBaseY: Float32Array | null = null;
  private elapsed = 0;
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2(-99, -99);
  private cameraRef: THREE.Camera | null = null;

  initFromGallery(scene: THREE.Scene, gallery: THREE.Object3D) {
    this.sceneRef = scene;
    if (this.units.length > 0) return;

    gallery.updateMatrixWorld(true);
    const deskBoxes = [new THREE.Box3(), new THREE.Box3()];
    const hasBox = [false, false];
    let existingPanel: THREE.Mesh | null = null;
    let existingBox: THREE.Box3 | null = null;
    const galleryBox = new THREE.Box3().setFromObject(gallery);

    gallery.traverse((obj) => {
      if (!(obj as THREE.Mesh).isMesh) return;
      const mesh = obj as THREE.Mesh;
      const b = new THREE.Box3().setFromObject(mesh);

      if (mesh.name.toLowerCase().includes("laptop")) {
        const center = b.getCenter(new THREE.Vector3());
        const idx = center.z > -5 ? 0 : 1;
        deskBoxes[idx].union(b);
        hasBox[idx] = true;
      }

      // Find the existing pale peach accent rectangle mounted on the back wall
      const width = b.max.x - b.min.x;
      const height = b.max.y - b.min.y;
      const depth = b.max.z - b.min.z;
      if (
        b.min.z < -11.0 &&
        width >= 0.8 &&
        width <= 3.6 &&
        height >= 1.2 &&
        depth <= 0.45 &&
        !mesh.name.toLowerCase().includes("screen") &&
        !mesh.name.toLowerCase().includes("slat")
      ) {
        if (!existingBox || width * height > (existingBox.max.x - existingBox.min.x) * (existingBox.max.y - existingBox.min.y)) {
          existingPanel = mesh;
          existingBox = b;
        }
      }
    });

    const fallbacks = [
      new THREE.Vector3(2.14, 0.855, -1.56),
      new THREE.Vector3(2.19, 0.83, -10.49),
    ];

    const padMat = new THREE.MeshStandardMaterial({
      color: 0x26292b,
      roughness: 0.9,
      metalness: 0.05,
    });
    const mouseBodyMat = new THREE.MeshStandardMaterial({
      color: 0x383c40,
      roughness: 0.35,
      metalness: 0.15,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0xc89b6e,
      roughness: 0.3,
      metalness: 0.7,
    });

    const deskYs = [0.855, 0.83];

    for (let i = 0; i < 2; i++) {
      let padPos = fallbacks[i].clone();
      if (hasBox[i]) {
        const b = deskBoxes[i];
        const centerZ = (b.min.z + b.max.z) * 0.5;
        padPos = new THREE.Vector3(b.min.x - 0.15, b.min.y, centerZ - 0.03);
        deskYs[i] = b.min.y;

        const screenTex = createLaptopScreenTexture(i === 0 ? "figma" : "vscode");
        const screenMat = new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: new THREE.Color(0xffffff),
          emissiveMap: screenTex,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        });
        const w = Math.max(0.26, (b.max.x - b.min.x) * 0.86);
        const h = Math.max(0.17, (b.max.y - b.min.y) * 0.8);
        const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat);
        screenPlane.position.set(
          (b.min.x + b.max.x) * 0.5,
          b.min.y + (b.max.y - b.min.y) * 0.54,
          b.max.z - 0.022
        );
        screenPlane.rotation.y = Math.PI;
        screenPlane.rotation.x = 0.14;
        scene.add(screenPlane);

        const glow = new THREE.PointLight(i === 0 ? 0xf3c69f : 0x8bb4ff, 0.32, 1.35, 2);
        glow.position.set(
          (b.min.x + b.max.x) * 0.5,
          b.min.y + 0.16,
          b.max.z - 0.14
        );
        scene.add(glow);
      }

      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.004, 0.20), padMat);
      pad.position.set(padPos.x, padPos.y + 0.002, padPos.z);
      pad.receiveShadow = true;
      scene.add(pad);

      const mouseGroup = new THREE.Group();
      const bodyGeo = new THREE.SphereGeometry(0.032, 16, 12);
      bodyGeo.scale(0.92, 0.52, 1.55);
      const body = new THREE.Mesh(bodyGeo, mouseBodyMat);
      body.position.y = 0.011;
      body.castShadow = true;
      mouseGroup.add(body);

      const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.008, 0.016), wheelMat);
      wheel.position.set(0, 0.023, 0.014);
      mouseGroup.add(wheel);

      mouseGroup.position.set(padPos.x, padPos.y + 0.004, padPos.z);
      scene.add(mouseGroup);

      this.units.push({
        padPos,
        mouseGroup,
        handBone: null,
        targetX: padPos.x,
        targetZ: padPos.z,
      });
    }

    // Warm museum track-light washes aimed at the 4 right-wall showcase frames
    const frameZs = [-3.0, -4.65, -6.3, -7.95];
    for (const z of frameZs) {
      const spot = new THREE.SpotLight(0xfff1dc, 2.8, 4.6, 0.44, 0.78, 1.5);
      spot.position.set(2.35, 3.05, z);
      spot.target.position.set(3.45, 1.68, z);
      scene.add(spot);
      scene.add(spot.target);
    }

    // Back wall: clone the existing pale peach panel beside itself & mount both boards flush on the wall
    const foundBox = existingBox as THREE.Box3 | null;
    const wallZ = foundBox ? foundBox.max.z : galleryBox.min.z + 0.22;
    const panelW = foundBox ? foundBox.max.x - foundBox.min.x : 1.75;
    const panelH = foundBox ? foundBox.max.y - foundBox.min.y : 2.35;
    const panelD = foundBox ? Math.max(0.02, foundBox.max.z - foundBox.min.z) : 0.03;
    const rightX = foundBox ? (foundBox.min.x + foundBox.max.x) * 0.5 : 0.95;
    const panelY = foundBox ? (foundBox.min.y + foundBox.max.y) * 0.5 : 1.85;
    const panelCenterZ = foundBox ? (foundBox.min.z + foundBox.max.z) * 0.5 : wallZ - panelD * 0.5;
    const leftX = rightX - panelW - 0.26;

    // Add one matching blank pale peach rectangle on the wall to the left of the existing one
    const paleMat = new THREE.MeshStandardMaterial({ color: 0xf1dfd2, roughness: 0.92, metalness: 0.0 });
    const leftPalePanel = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, panelD), paleMat);
    leftPalePanel.position.set(leftX, panelY, panelCenterZ + 0.004);
    leftPalePanel.receiveShadow = true;
    scene.add(leftPalePanel);

    // Mount Brand Wall (left panel) & 3-Step Process Board (existing right panel) flush on the wall
    const boardScale = Math.min(1.0, (panelW * 0.78) / 1.12);
    const leftBoard = buildFramedBackBoard(createBrandWallTexture(), leftX, panelY, wallZ + 0.02, false);
    const rightBoard = buildFramedBackBoard(createProcessBoardTexture(), rightX, panelY, wallZ + 0.02, false);
    if (boardScale < 0.98) {
      leftBoard.scale.setScalar(boardScale);
      rightBoard.scale.setScalar(boardScale);
    }
    scene.add(leftBoard);
    scene.add(rightBoard);

    for (const bx of [leftX, rightX]) {
      const backSpot = new THREE.SpotLight(0xfff2df, 2.4, 5.2, 0.5, 0.78, 1.5);
      backSpot.position.set(bx, 3.2, wallZ + 1.5);
      backSpot.target.position.set(bx, panelY, wallZ);
      scene.add(backSpot);
      scene.add(backSpot.target);
    }

    // HERO_ENTRANCE_UPGRADE: Warm oak slats behind bronze plaque + flanking terracotta planters + entry mat
    const oakMat = new THREE.MeshStandardMaterial({ color: 0xc9a882, roughness: 0.72, metalness: 0.05 });
    for (let i = 0; i < 11; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.75, 0.032), oakMat);
      slat.position.set(2.15 + i * 0.12, 1.48, 3.615);
      slat.castShadow = true;
      slat.receiveShadow = true;
      scene.add(slat);
    }

    // Warm architectural wall-washer spotlight grazing the AAKAR STUDIO bronze plaque
    const plaqueSpot = new THREE.SpotLight(0xffebd0, 3.4, 5.2, 0.45, 0.75, 1.4);
    plaqueSpot.position.set(2.75, 3.15, 4.85);
    plaqueSpot.target.position.set(2.75, 1.65, 3.65);
    scene.add(plaqueSpot);
    scene.add(plaqueSpot.target);

    // Sculptural terracotta planters + lush greenery flanking the entrance glass
    const potMat = new THREE.MeshStandardMaterial({ color: 0xb9714d, roughness: 0.78, metalness: 0.04 });
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x3b2f28, roughness: 0.95 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x6b5340, roughness: 0.85 });
    const leafDark = new THREE.MeshStandardMaterial({ color: 0x3f5e4d, roughness: 0.75 });
    const leafMid = new THREE.MeshStandardMaterial({ color: 0x587b65, roughness: 0.72 });

    const buildEntrancePlant = (px: number, pz: number, scale: number) => {
      const g = new THREE.Group();
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.18 * scale, 0.54 * scale, 20), potMat);
      pot.position.y = 0.27 * scale;
      pot.castShadow = true;
      pot.receiveShadow = true;
      g.add(pot);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24 * scale, 0.018 * scale, 10, 24), potMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.54 * scale;
      g.add(rim);

      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.22 * scale, 0.02, 16), soilMat);
      soil.position.y = 0.51 * scale;
      g.add(soil);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.022 * scale, 0.032 * scale, 0.72 * scale, 10), stemMat);
      trunk.position.y = 0.82 * scale;
      trunk.castShadow = true;
      g.add(trunk);

      const clusters: [number, number, number, number, boolean][] = [
        [0, 1.24, 0, 0.26, true],
        [-0.17, 1.08, 0.1, 0.2, false],
        [0.18, 1.12, -0.06, 0.21, false],
        [0.05, 1.02, 0.18, 0.18, true],
        [-0.12, 1.32, -0.08, 0.17, false],
        [0.12, 1.35, 0.08, 0.16, true],
      ];
      clusters.forEach(([cx, cy, cz, r, isDark]) => {
        const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(r * scale, 1), isDark ? leafDark : leafMid);
        crown.position.set(cx * scale, cy * scale, cz * scale);
        crown.castShadow = true;
        g.add(crown);
      });

      g.position.set(px, 0, pz);
      return g;
    };

    scene.add(buildEntrancePlant(2.85, 4.18, 1.05));
    scene.add(buildEntrancePlant(-2.32, 4.18, 0.88));

    // Woven dark-charcoal & bronze entrance threshold mat
    const matCanvas = document.createElement("canvas");
    matCanvas.width = 512;
    matCanvas.height = 256;
    const mctx = matCanvas.getContext("2d")!;
    mctx.fillStyle = "#262b2c";
    mctx.fillRect(0, 0, 512, 256);
    mctx.strokeStyle = "#c89b6e";
    mctx.lineWidth = 8;
    mctx.strokeRect(16, 16, 480, 224);
    mctx.fillStyle = "rgba(217, 169, 122, 0.65)";
    mctx.font = "600 26px -apple-system, BlinkMacSystemFont, sans-serif";
    mctx.textAlign = "center";
    mctx.textBaseline = "middle";
    mctx.fillText("AAKAR STUDIO", 256, 128);
    const entryTex = new THREE.CanvasTexture(matCanvas);
    entryTex.colorSpace = THREE.SRGBColorSpace;
    const entryMat = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.008, 1.15),
      new THREE.MeshStandardMaterial({ map: entryTex, roughness: 0.94, metalness: 0.04 })
    );
    entryMat.position.set(0.32, 0.004, 4.45);
    entryMat.receiveShadow = true;
    scene.add(entryMat);

    // Woven studio rugs under Desk 1 & Desk 2
    const rugCanvas = document.createElement("canvas");
    rugCanvas.width = 256;
    rugCanvas.height = 256;
    const rctx = rugCanvas.getContext("2d")!;
    rctx.fillStyle = "#dfd4c4";
    rctx.fillRect(0, 0, 256, 256);
    rctx.strokeStyle = "#b8734b";
    rctx.lineWidth = 10;
    rctx.strokeRect(14, 14, 228, 228);
    rctx.strokeStyle = "rgba(44, 51, 52, 0.08)";
    rctx.lineWidth = 2;
    for (let y = 26; y < 230; y += 8) {
      rctx.beginPath();
      rctx.moveTo(24, y);
      rctx.lineTo(232, y);
      rctx.stroke();
    }
    const rugTex = new THREE.CanvasTexture(rugCanvas);
    rugTex.colorSpace = THREE.SRGBColorSpace;
    const rugMat = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96, metalness: 0.0 });
    for (const [rx, rz, rw, rd] of [
      [2.48, -1.25, 2.35, 2.55],
      [2.48, -10.22, 2.25, 2.35],
    ]) {
      const rug = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.008, rd), rugMat);
      rug.position.set(rx, 0.004, rz);
      rug.receiveShadow = true;
      scene.add(rug);
    }

    // Golden-hour dust motes drifting softly in the entrance & gallery corridor
    const moteCount = 85;
    const posArr = new Float32Array(moteCount * 3);
    const baseY = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      posArr[i * 3] = -1.6 + Math.random() * 4.4;
      const y = 0.4 + Math.random() * 2.5;
      posArr[i * 3 + 1] = y;
      baseY[i] = y;
      posArr[i * 3 + 2] = 4.6 - Math.random() * 14.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xffe4b8,
      size: 0.022,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(moteGeo, moteMat);
    this.dustBaseY = baseY;
    scene.add(this.dustPoints);

    // Track pointer & clicks for frame hover glow + Case-Study Lightbox
    if (typeof window !== "undefined") {
      window.addEventListener("pointermove", (e) => {
        this.pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      }, { passive: true });
      window.addEventListener("click", (e) => {
        const target = e.target as HTMLElement | null;
        if (target && target.tagName !== "CANVAS") return;
        if (this.hoveredFrame >= 0) {
          window.dispatchEvent(new CustomEvent("studio:open-project", { detail: this.hoveredFrame }));
        }
      });
    }

    // Tabletop role nameplates
    scene.add(
      buildDeskNameplate(
        "Desk 01 · Craft",
        "Lead Designer",
        "Brand · UI · Motion",
        new THREE.Vector3(2.02, deskYs[0], -0.45),
        -0.52
      )
    );
    scene.add(
      buildDeskNameplate(
        "Desk 02 · Build",
        "Lead Engineer",
        "Next.js · WebGL · Systems",
        new THREE.Vector3(2.04, deskYs[1], -9.48),
        -0.52
      )
    );
  }

  attachTeammate(root: THREE.Object3D, deskIndex: 0 | 1) {
    let found: THREE.Object3D | null = null;
    root.traverse((obj) => {
      if (found) return;
      const n = obj.name.toLowerCase();
      if (
        n.includes("righthand") &&
        !n.includes("thumb") &&
        !n.includes("index") &&
        !n.includes("middle") &&
        !n.includes("ring") &&
        !n.includes("pinky")
      ) {
        found = obj;
      }
    });
    if (this.units[deskIndex]) {
      this.units[deskIndex].handBone = found;
    }
  }

  update(dt: number) {
    if (!this.screensUpgraded && this.sceneRef) {
      const targetZs = [-3.0, -4.65, -6.3, -7.95];
      const matched: (THREE.Mesh | null)[] = [null, null, null, null];
      const wp = new THREE.Vector3();
      this.sceneRef.traverse((obj) => {
        if (!(obj as THREE.Mesh).isMesh) return;
        const m = obj as THREE.Mesh;
        if (m.geometry?.type !== "PlaneGeometry") return;
        m.getWorldPosition(wp);
        if (wp.x < 3.2 || wp.x > 3.6) return;
        targetZs.forEach((tz, idx) => {
          if (!matched[idx] && Math.abs(wp.z - tz) < 0.2) matched[idx] = m;
        });
      });
      if (matched.every(Boolean)) {
        this.screensUpgraded = true;
        this.frameMeshes = matched as THREE.Mesh[];
        this.baseFrameXs = this.frameMeshes.map((m) => m.position.x);
        const loader = new THREE.TextureLoader();
        matched.forEach((mesh, idx) => {
          if (!mesh) return;
          loader.load(`/projects/screen-0${idx + 1}.png`, (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 8;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            mat.map = tex;
            mat.emissive = new THREE.Color(0xffffff);
            mat.emissiveMap = tex;
            mat.emissiveIntensity = 0.22;
            mat.needsUpdate = true;
          });
        });
      }
    }
    this.elapsed += dt;
    if (this.dustPoints && this.dustBaseY) {
      const attr = this.dustPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < this.dustBaseY.length; i++) {
        attr.setY(i, this.dustBaseY[i] + Math.sin(this.elapsed * 0.7 + i) * 0.045);
      }
      attr.needsUpdate = true;
    }
    if (!this.cameraRef && this.sceneRef) {
      this.sceneRef.traverse((o) => {
        if ((o as THREE.Camera).isCamera) this.cameraRef = o as THREE.Camera;
      });
    }
    if (this.cameraRef && this.frameMeshes.length === 4) {
      this.raycaster.setFromCamera(this.pointerNdc, this.cameraRef);
      const hits = this.raycaster.intersectObjects(this.frameMeshes, false);
      this.hoveredFrame = hits.length > 0 ? this.frameMeshes.indexOf(hits[0].object as THREE.Mesh) : -1;
      document.body.style.cursor = this.hoveredFrame >= 0 ? "pointer" : "";
      this.frameMeshes.forEach((m, idx) => {
        const targetX = this.baseFrameXs[idx] - (idx === this.hoveredFrame ? 0.045 : 0);
        m.position.x += (targetX - m.position.x) * Math.min(1, dt * 10);
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity += ((idx === this.hoveredFrame ? 0.36 : 0.22) - mat.emissiveIntensity) * Math.min(1, dt * 10);
      });
    }
    const smooth = 1 - Math.exp(-14 * dt);
    for (const u of this.units) {
      if (u.handBone) {
        u.handBone.getWorldPosition(this.tmpVec);
        const dx = this.tmpVec.x - u.padPos.x;
        const dz = this.tmpVec.z - u.padPos.z;
        if (Math.hypot(dx, dz) < 0.24) {
          u.targetX = u.padPos.x + THREE.MathUtils.clamp(dx, -0.065, 0.065);
          u.targetZ = u.padPos.z + THREE.MathUtils.clamp(dz, -0.055, 0.055);
        }
      }
      u.mouseGroup.position.x += (u.targetX - u.mouseGroup.position.x) * smooth;
      u.mouseGroup.position.z += (u.targetZ - u.mouseGroup.position.z) * smooth;
    }
  }
}
