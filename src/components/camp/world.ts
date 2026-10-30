import * as THREE from "three";

/**
 * A night camp in a pine clearing, rendered at a third of the resolution and
 * scaled up with nearest-neighbour so it reads as pixels. Everything is built
 * from primitives, no assets: low-poly hills and pines, a campfire with
 * embers, four runestones (one per craft), fireflies, ground mist, stars and
 * an aurora. The page moves the camera between stations as you scroll.
 */

/** Rune glow colour per craft, in content order: Backend, Agents and LLMs, Fundamentals, Data and cloud. */
export const RUNE_COLORS = ["#ff9a52", "#ff86c0", "#7dffc4", "#c8a6ff"];

type Station = { pos: THREE.Vector3; look: THREE.Vector3; shift: number };

export type World = {
  /** Camera station: 0 hero, 1..4 the runestones (fractional values travel between them), 5 sky, 6 forest edge, 7 the fire. */
  setStation(s: number): void;
  /** Which runestone burns brightest, or -1 for none. */
  setActive(i: number): void;
  /** The fire flares for a moment. */
  flare(): void;
  /** Stoke the fire: a burst of embers. */
  burst(): void;
  dispose(): void;
};

const PIXEL = 3; // one rendered pixel per 3x3 CSS pixels

// Small deterministic noise so the world is the same on every visit.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise2(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
/** Ground height: a flat clearing in the middle, hills rising towards the treeline. */
function heightAt(x: number, z: number) {
  const r = Math.hypot(x, z);
  const hills = noise2(x * 0.06, z * 0.06) * 4 + noise2(x * 0.17, z * 0.17) * 1.2;
  return hills * THREE.MathUtils.smoothstep(r, 9, 30) - 0.2 + noise2(x * 0.5, z * 0.5) * 0.15;
}

const STONE_ANGLES = [150, 118, 62, 30].map((d) => THREE.MathUtils.degToRad(d));
const STONE_R = 7.5;
const stonePos = STONE_ANGLES.map((a) => new THREE.Vector3(Math.cos(a) * STONE_R, 0, -Math.sin(a) * STONE_R));

/** Elder Futhark-style glyphs as strokes in a 0..1 box: fehu, algiz, othala, raido. */
const RUNES: [number, number, number, number][][] = [
  [[0.3, 0, 0.3, 1], [0.3, 0.75, 0.75, 1], [0.3, 0.45, 0.75, 0.7]],
  [[0.5, 0, 0.5, 1], [0.5, 0.6, 0.15, 1], [0.5, 0.6, 0.85, 1]],
  [[0.2, 0, 0.75, 0.55], [0.8, 0, 0.25, 0.55], [0.25, 0.55, 0.5, 0.95], [0.75, 0.55, 0.5, 0.95]],
  [[0.3, 0, 0.3, 1], [0.3, 1, 0.75, 0.78], [0.75, 0.78, 0.3, 0.55], [0.3, 0.55, 0.78, 0]],
];

function runeTexture(strokes: [number, number, number, number][]) {
  const c = document.createElement("canvas");
  c.width = 12;
  c.height = 24;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#fff";
  g.lineWidth = 2;
  g.lineCap = "square";
  for (const [x1, y1, x2, y2] of strokes) {
    g.beginPath();
    g.moveTo(1 + x1 * 10, 23 - y1 * 22);
    g.lineTo(1 + x2 * 10, 23 - y2 * 22);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  return t;
}

const AURORA_FRAG = `
uniform float uTime;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a*n(p); p *= 2.1; a *= 0.5; } return s; }
void main(){
  // Curtains: bright folds along u that drift and ripple, fading at the top and bottom.
  float u = vUv.x * 7.0;
  float fold = fbm(vec2(u + uTime * 0.04, uTime * 0.03));
  float band = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.45, vUv.y + fold * 0.25);
  float rays = 0.55 + 0.45 * sin(u * 9.0 + fold * 10.0 + uTime * 0.25);
  float curtain = pow(fbm(vec2(u * 1.6 - uTime * 0.05, vUv.y * 2.0)), 1.6) * band * rays;
  vec3 mint = vec3(0.49, 1.0, 0.77), rose = vec3(1.0, 0.53, 0.75);
  vec3 col = mix(mint, rose, smoothstep(0.35, 0.95, vUv.y + fold * 0.3 - 0.15));
  gl_FragColor = vec4(col * curtain * 1.15, 1.0);
}`;

const MIST_FRAG = `
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a*n(p); p *= 2.0; a *= 0.5; } return s; }
void main(){
  vec2 p = vUv * 9.0 + vec2(uTime * 0.03, uSeed);
  float m = fbm(p + fbm(p * 0.7 - uTime * 0.02));
  float edge = smoothstep(0.5, 0.2, distance(vUv, vec2(0.5)));
  gl_FragColor = vec4(vec3(0.62, 0.72, 0.7), smoothstep(0.4, 0.85, m) * edge * 0.22);
}`;

const VERT_UV = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export function createWorld(canvas: HTMLCanvasElement, opts: { reduced: boolean; fine: boolean }): World {
  const { reduced } = opts;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setClearColor(0x0d1714);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap; // hard pixel shadows suit the look

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x101d1a, 0.032);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 200);

  // ---- light ---------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0x5f8f88, 0x0a1210, 0.9));
  const moon = new THREE.DirectionalLight(0xbfe3df, 1.1);
  moon.position.set(-18, 28, -14);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  Object.assign(moon.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 80 });
  scene.add(moon);
  const fireLight = new THREE.PointLight(0xff8a3d, 40, 0, 2);
  fireLight.position.set(0, 1.2, 0);
  scene.add(fireLight);

  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);
  const lambert = (color: number, extra: THREE.MeshLambertMaterialParameters = {}) =>
    keep(new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra }));

  // ---- ground --------------------------------------------------------------
  const groundGeo = keep(new THREE.PlaneGeometry(180, 180, 90, 90));
  groundGeo.rotateX(-Math.PI / 2);
  const gp = groundGeo.attributes.position;
  const gcol = new Float32Array(gp.count * 3);
  const moss = new THREE.Color(0x3e5a44), dark = new THREE.Color(0x1d2c24), dirt = new THREE.Color(0x4a3f33);
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), z = gp.getZ(i);
    gp.setY(i, heightAt(x, z));
    const c = dark.clone().lerp(moss, noise2(x * 0.3, z * 0.3));
    c.lerp(dirt, THREE.MathUtils.smoothstep(2.6, 1.2, Math.hypot(x, z))); // a worn patch round the fire
    c.toArray(gcol, i * 3);
  }
  groundGeo.setAttribute("color", new THREE.BufferAttribute(gcol, 3));
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, lambert(0xffffff, { vertexColors: true }));
  ground.receiveShadow = true;
  scene.add(ground);

  // ---- pines and rocks -----------------------------------------------------
  const rand = rng(7);
  const trees: { x: number; z: number; s: number }[] = [];
  while (trees.length < 260) {
    const a = rand() * Math.PI * 2, r = 12 + rand() * 48;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (z > -6 && Math.abs(x) < 13) continue; // keep the camera's walk open
    trees.push({ x, z, s: 0.8 + rand() * 0.9 });
  }
  const tierGeo = keep(new THREE.ConeGeometry(1.6, 2.6, 6));
  const trunkGeo = keep(new THREE.CylinderGeometry(0.18, 0.26, 1.6, 5));
  const tiers = new THREE.InstancedMesh(tierGeo, lambert(0x1f3b2c), trees.length * 3);
  const trunks = new THREE.InstancedMesh(trunkGeo, lambert(0x3a2a1e), trees.length);
  tiers.castShadow = trunks.castShadow = true;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const tint = new THREE.Color();
  trees.forEach((t, i) => {
    const y = heightAt(t.x, t.z);
    trunks.setMatrixAt(i, m4.compose(v.set(t.x, y + 0.8 * t.s, t.z), q.identity(), sc.setScalar(t.s)));
    for (let k = 0; k < 3; k++) {
      const s = t.s * (1 - k * 0.24);
      q.setFromAxisAngle(sc.set(0, 1, 0), rand() * 6);
      tiers.setMatrixAt(i * 3 + k, m4.compose(v.set(t.x, y + t.s * (2.1 + k * 1.35), t.z), q, sc.setScalar(s)));
      tiers.setColorAt(i * 3 + k, tint.setHSL(0.4 + rand() * 0.05, 0.35, 0.16 + rand() * 0.07));
    }
  });
  scene.add(tiers, trunks);

  const rockGeo = keep(new THREE.IcosahedronGeometry(0.5, 0));
  const rocks = new THREE.InstancedMesh(rockGeo, lambert(0x5b625e), 60);
  rocks.castShadow = rocks.receiveShadow = true;
  for (let i = 0; i < 60; i++) {
    const a = rand() * Math.PI * 2, r = 4 + rand() * 30, x = Math.cos(a) * r, z = Math.sin(a) * r;
    q.setFromEuler(new THREE.Euler(rand() * 3, rand() * 3, rand() * 3));
    rocks.setMatrixAt(i, m4.compose(v.set(x, heightAt(x, z), z), q, sc.set(0.6 + rand(), 0.4 + rand() * 0.6, 0.6 + rand())));
  }
  scene.add(rocks);

  // ---- campfire ------------------------------------------------------------
  const fire = new THREE.Group();
  const logGeo = keep(new THREE.CylinderGeometry(0.12, 0.14, 1.5, 5));
  // Logs laid in a star, ends pointing in, leaving the middle open for the coals.
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const log = new THREE.Mesh(logGeo, lambert(0x4a3020));
    log.rotation.set(0, -a, Math.PI / 2 - 0.25, "YXZ");
    log.position.set(Math.cos(a) * 0.62, 0.16, Math.sin(a) * 0.62);
    log.castShadow = true;
    fire.add(log);
  }
  const ringGeo = keep(new THREE.DodecahedronGeometry(0.22, 0));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s = new THREE.Mesh(ringGeo, lambert(0x6c6f6a));
    s.position.set(Math.cos(a) * 0.95, 0.08, Math.sin(a) * 0.95);
    fire.add(s);
  }
  // A bed of glowing coals under the flames.
  const coals = new THREE.Mesh(keep(new THREE.IcosahedronGeometry(0.34, 0)), keep(new THREE.MeshBasicMaterial({ color: 0xff7a26 })));
  coals.scale.y = 0.45;
  coals.position.y = 0.2;
  fire.add(coals);
  scene.add(fire);

  // ---- runestones ----------------------------------------------------------
  const stoneGeo = keep(new THREE.BoxGeometry(1.1, 2.6, 0.5, 2, 3, 1));
  const sp = stoneGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const y = sp.getY(i);
    sp.setX(i, sp.getX(i) * (1 - (y + 1.3) * 0.12) + (hash2(i, 1) - 0.5) * 0.12);
    sp.setZ(i, sp.getZ(i) + (hash2(i, 2) - 0.5) * 0.1);
    if (y > 1.2) sp.setY(i, y + (hash2(i, 3) - 0.3) * 0.3);
  }
  stoneGeo.computeVertexNormals();
  const runeGeo = keep(new THREE.PlaneGeometry(0.55, 1.1));
  const runes = stonePos.map((p, i) => {
    const g = new THREE.Group();
    g.position.set(p.x, heightAt(p.x, p.z) + 1.2, p.z);
    g.lookAt(0, g.position.y, 6); // face the clearing
    const stone = new THREE.Mesh(stoneGeo, lambert(0x6f7470));
    stone.castShadow = stone.receiveShadow = true;
    const glyph = new THREE.Mesh(
      runeGeo,
      keep(new THREE.MeshBasicMaterial({ map: keep(runeTexture(RUNES[i])), color: RUNE_COLORS[i], transparent: true, fog: false })),
    );
    glyph.position.set(0, 0.1, 0.27);
    const light = new THREE.PointLight(RUNE_COLORS[i], 1, 6, 2);
    light.position.set(0, 0.3, 0.9);
    g.add(stone, glyph, light);
    scene.add(g);
    return { glyph, light, glow: 0.35 };
  });

  // ---- sky: stars and aurora -----------------------------------------------
  const starGeo = keep(new THREE.BufferGeometry());
  const starPos = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) {
    const a = rand() * Math.PI * 2, e = 0.12 + rand() * 1.3;
    v.setFromSphericalCoords(110, Math.PI / 2 - e, a).toArray(starPos, i * 3);
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, keep(new THREE.PointsMaterial({ color: 0xf4efe0, size: 1, sizeAttenuation: false, fog: false }))));

  const auroraMat = keep(
    new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: VERT_UV,
      fragmentShader: AURORA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    }),
  );
  const aurora = new THREE.Mesh(keep(new THREE.CylinderGeometry(95, 95, 46, 48, 1, true, Math.PI * 0.6, Math.PI * 0.85)), auroraMat);
  aurora.position.y = 34;
  scene.add(aurora);

  // ---- ground mist -----------------------------------------------------------
  const mistGeo = keep(new THREE.PlaneGeometry(70, 70));
  const mists = [0.35, 0.8, 1.4].map((y, i) => {
    const m = keep(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uSeed: { value: i * 3.7 } },
        vertexShader: VERT_UV,
        fragmentShader: MIST_FRAG,
        transparent: true,
        depthWrite: false,
      }),
    );
    const mesh = new THREE.Mesh(mistGeo, m);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    scene.add(mesh);
    return m;
  });

  // ---- particles: embers and fireflies ---------------------------------------
  // Every particle is a square of whole pixels, never smaller than one, glowing additively.
  const pixelMat = keep(
    new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 300 } },
      vertexShader: `
        attribute float aSize; attribute vec3 aColor; varying vec3 vColor; uniform float uScale;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(floor(aSize * uScale / -mv.z + 0.5), 1.0, 3.0);
          gl_Position = projectionMatrix * mv;
          vColor = aColor;
        }`,
      fragmentShader: `varying vec3 vColor; void main(){ gl_FragColor = vec4(vColor, 1.0); }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const points = (n: number) => {
    const geo = keep(new THREE.BufferGeometry());
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    const p = new THREE.Points(geo, pixelMat);
    p.frustumCulled = false;
    scene.add(p);
    const flush = () => {
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aColor.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
    };
    return { pos, col, size, flush };
  };

  // Fire: yellow at the heart, orange, then red as each flame lick rises, narrows and dies.
  const FLAMES = 150;
  const flames = points(FLAMES);
  const flame = Array.from({ length: FLAMES }, () => ({ x: 0, y: -10, z: 0, vy: 0, life: 0, max: 1 }));
  const spawnFlame = (f: (typeof flame)[number], boost: number) => {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.42;
    f.x = Math.cos(a) * r;
    f.z = Math.sin(a) * r;
    f.y = 0.25;
    f.vy = (1.1 + rand() * 1.2) * (1 + boost * 0.8);
    f.max = f.life = (0.45 + rand() * 0.45) * (1 - r) * (1 + boost * 0.5);
  };
  const FIRE = [new THREE.Color(1, 0.93, 0.55), new THREE.Color(1, 0.55, 0.16), new THREE.Color(0.75, 0.16, 0.05), new THREE.Color(0, 0, 0)];
  const fireColor = (u: number, out: THREE.Color) => {
    const x = Math.min(2.999, u * 3), i = Math.floor(x);
    return out.copy(FIRE[i]).lerp(FIRE[i + 1], x - i);
  };

  const EMBERS = 160;
  const embers = points(EMBERS);
  const ember = Array.from({ length: EMBERS }, () => ({ x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, life: 0 }));
  const spawnEmber = (e: (typeof ember)[number], kick: number) => {
    e.x = (rand() - 0.5) * 0.5;
    e.y = 0.6;
    e.z = (rand() - 0.5) * 0.5;
    const a = rand() * Math.PI * 2;
    e.vx = Math.cos(a) * (0.15 + kick * rand() * 2.2);
    e.vz = Math.sin(a) * (0.15 + kick * rand() * 2.2);
    e.vy = 0.9 + rand() * 1.1 + kick * rand() * 3;
    e.life = 1.4 + rand() * 1.6;
  };

  const FLIES = opts.fine ? 90 : 50;
  const flies = points(FLIES);
  const fly = Array.from({ length: FLIES }, () => {
    const a = rand() * Math.PI * 2, r = 2.5 + rand() * 11;
    return { x: Math.cos(a) * r, y: 0.5 + rand() * 2.5, z: Math.sin(a) * r * 0.8, vx: 0, vy: 0, vz: 0, ph: rand() * 6 };
  });

  // ---- camera stations -------------------------------------------------------
  const S = (p: [number, number, number], l: [number, number, number], shift: number): Station => ({
    pos: new THREE.Vector3(...p),
    look: new THREE.Vector3(...l),
    shift,
  });
  // Wide screens see each runestone across the fire; tall ones stand beside the stone, so the
  // flames stay out of the copy at the bottom of the screen.
  const stationsFor = (tall: boolean): Station[] => [
    S([0.5, 3.4, 13], [0, 1.6, -2], 1),
    ...stonePos.map((p) => {
      const d = p.clone().normalize();
      return tall
        ? S([p.x * 0.3, 2.9, p.z * 0.3 + 5.4], [p.x, 0.9, p.z], 1)
        : S([-d.x * 4.6, 3.2, -d.z * 4.6 + 1.5], [p.x, 1.6, p.z], 1);
    }),
    S([0, 3.2, 11], [0, 11, -40], 0.4),
    S([-7, 2.6, 7], [-14, 2.4, -14], 0.6),
    S([0, 2.8, 9.5], [0, 6.8, -6], 0),
  ];
  let stations = stationsFor(false);
  let station = 0;
  const stationAt = (s: number) => {
    const i = Math.min(stations.length - 2, Math.floor(s));
    const f = THREE.MathUtils.clamp(s - i, 0, 1);
    const a = stations[i], b = stations[i + 1];
    return { pos: a.pos.clone().lerp(b.pos, f), look: a.look.clone().lerp(b.look, f), shift: a.shift + (b.shift - a.shift) * f };
  };
  let target = stationAt(0);
  const camPos = target.pos.clone(), camLook = target.look.clone();
  let shift = target.shift;
  let active = -1, flareAmt = 0;

  // ---- input ---------------------------------------------------------------
  const mouse = new THREE.Vector2(), mouseWorld = new THREE.Vector3();
  let mouseOn = false;
  const ray = new THREE.Raycaster();
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    mouseOn = true;
  };
  const onLeave = () => (mouseOn = false);
  addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  // ---- size ------------------------------------------------------------------
  let W = 1, H = 1;
  const resize = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    renderer.setPixelRatio(1 / PIXEL);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    pixelMat.uniforms.uScale.value = H / PIXEL / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    stations = stationsFor(W <= H * 1.05);
    target = stationAt(station);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // ---- loop ----------------------------------------------------------------
  const clock = new THREE.Clock();
  let t = 4; // start mid-flicker so a frozen frame still looks alive
  const frame = () => {
    const dt = Math.min(clock.getDelta(), 1 / 30);
    if (!reduced) t += dt;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 2.2);

    // Camera glides to its station; the pointer nudges where it looks.
    camPos.lerp(target.pos, k);
    camLook.lerp(target.look, k);
    shift += (target.shift - shift) * k;
    camera.position.copy(camPos);
    const look = camLook.clone();
    if (mouseOn && !reduced) look.add(v.set(mouse.x * 0.6, mouse.y * 0.35, 0));
    camera.lookAt(look);
    // Wide screens keep the copy on the left, so the scene's focus slides right; tall screens push it up.
    const wide = W > H * 1.05;
    camera.setViewOffset(W, H, wide ? -W * 0.14 * shift : 0, wide ? 0 : H * 0.16 * shift, W, H);

    // Fire: licks rise and pull inward, so the flame narrows to a point.
    flareAmt = Math.max(0, flareAmt - dt * 1.2);
    const flick = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1) + 0.1 * Math.sin(t * 23);
    flame.forEach((f, i) => {
      if (!reduced || f.life <= 0) {
        f.life -= reduced ? 0 : dt;
        if (f.life <= 0) spawnFlame(f, flareAmt);
        if (reduced) f.life = f.max * rand(); // a frozen, believable fire
        f.y += f.vy * dt * (reduced ? 0 : 1);
        f.x *= 1 - dt * 1.6;
        f.z *= 1 - dt * 1.6;
        f.x += Math.sin(t * 6 + f.y * 4) * dt * 0.12;
      }
      const u = 1 - f.life / f.max;
      flames.pos.set([f.x, f.y, f.z], i * 3);
      fireColor(u, tint).toArray(flames.col, i * 3);
      flames.size[i] = (0.34 - u * 0.24) * (1 + flareAmt * 0.4);
    });
    flames.flush();
    fireLight.intensity = (34 + 10 * flick) * (1 + flareAmt * 1.5);

    // Runestones: the active one burns.
    runes.forEach((r, i) => {
      r.glow += ((i === active ? 1 : 0.3) - r.glow) * (reduced ? 1 : 1 - Math.exp(-dt * 3));
      r.light.intensity = r.glow * 7 * (0.9 + 0.1 * Math.sin(t * 3 + i));
      (r.glyph.material as THREE.MeshBasicMaterial).opacity = 0.35 + r.glow * 0.65;
    });

    auroraMat.uniforms.uTime.value = t;
    mists.forEach((m) => (m.uniforms.uTime.value = t));

    // Embers rise, sway and cool.
    if (!reduced) {
      ember.forEach((e) => {
        e.life -= dt;
        if (e.life <= 0) {
          if (rand() < dt * 30) spawnEmber(e, 0);
          else e.y = -10;
          return;
        }
        e.vx += Math.sin(t * 2 + e.y * 3) * dt * 0.6;
        e.vy -= dt * 0.25;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.z += e.vz * dt;
      });
    }
    ember.forEach((e, i) => {
      embers.pos.set([e.x, e.y, e.z], i * 3);
      const glow = Math.min(1, e.life);
      embers.col.set([glow, glow * 0.55, glow * 0.18], i * 3);
      embers.size[i] = 0.05;
    });
    embers.flush();

    // Fireflies wander, and drift towards the pointer when it is around.
    if (mouseOn && !reduced) {
      ray.setFromCamera(mouse, camera);
      mouseWorld.copy(ray.ray.origin).addScaledVector(ray.ray.direction, 7);
    }
    fly.forEach((f, i) => {
      if (!reduced) {
        f.vx += Math.sin(t * 0.7 + f.ph) * dt * 0.5;
        f.vy += Math.cos(t * 0.9 + f.ph * 1.3) * dt * 0.4;
        f.vz += Math.sin(t * 0.6 + f.ph * 2.1) * dt * 0.5;
        if (mouseOn) {
          const dx = mouseWorld.x - f.x, dy = mouseWorld.y - f.y, dz = mouseWorld.z - f.z;
          const d = Math.hypot(dx, dy, dz);
          if (d < 5) {
            f.vx += (dx / d) * dt * 1.6;
            f.vy += (dy / d) * dt * 1.6;
            f.vz += (dz / d) * dt * 1.6;
          }
        }
        f.vx *= 0.97;
        f.vy *= 0.97;
        f.vz *= 0.97;
        f.x += f.vx * dt;
        f.y = THREE.MathUtils.clamp(f.y + f.vy * dt, 0.3, 5);
        f.z += f.vz * dt;
      }
      flies.pos.set([f.x, f.y, f.z], i * 3);
      const glow = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.7 + f.ph * 3));
      flies.col.set([0.72 * glow, 1.0 * glow, 0.45 * glow], i * 3);
      flies.size[i] = 0.06;
    });
    flies.flush();

    renderer.render(scene, camera);
  };
  renderer.setAnimationLoop(frame);

  return {
    setStation(s) {
      station = s;
      target = stationAt(s);
    },
    setActive(i) {
      active = i;
    },
    flare() {
      flareAmt = 1;
    },
    burst() {
      if (reduced) return;
      flareAmt = 1;
      let n = 0;
      for (const e of ember) {
        if (n >= 70) break;
        if (e.life > 0.4) continue;
        spawnEmber(e, 1);
        n++;
      }
    },
    dispose() {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      disposables.forEach((d) => d.dispose());
      tiers.dispose();
      trunks.dispose();
      rocks.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
