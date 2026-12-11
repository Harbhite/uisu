import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { FC } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CENTROID, FACES, H, PLAN, ROOF_Y, TARGET_Y, buildLouvres, lagosTime, mulberry32 } from "./ui-tower/towerMath";

/* ------------------------------------------------------------------ */
/* Procedural textures (no image assets): weathered, blue-white concrete */
/* ------------------------------------------------------------------ */

function makeConcrete(w: number, h: number, seed: number, seamEvery: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const tex = new THREE.CanvasTexture(c);
  const g = c.getContext("2d");
  if (!g) return tex;
  const rnd = mulberry32(seed);

  const base = g.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, "#eef2f5");
  base.addColorStop(0.55, "#e3e9ee");
  base.addColorStop(1, "#cfdae5");
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);

  // fine speckle
  for (let i = 0; i < (w * h) / 90; i++) {
    const dark = rnd() < 0.5;
    g.fillStyle = dark ? `rgba(70,80,95,${0.03 + rnd() * 0.07})` : `rgba(255,255,255,${0.05 + rnd() * 0.1})`;
    g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 1.5, 1 + rnd() * 1.5);
  }

  // precast panel seams
  for (let y = seamEvery * 0.55; y < h; y += seamEvery * (0.85 + rnd() * 0.3)) {
    g.fillStyle = "rgba(60,70,85,0.28)";
    g.fillRect(0, y, w, 2);
    g.fillStyle = "rgba(255,255,255,0.55)";
    g.fillRect(0, y + 2, w, 1.5);
  }
  g.fillStyle = "rgba(60,70,85,0.18)";
  g.fillRect(w * 0.52, 0, 1.5, h);

  // rain streaks running down the wall
  for (let i = 0; i < w / 7; i++) {
    const x = rnd() * w;
    const y0 = rnd() * h * 0.9;
    const len = 80 + rnd() * 520;
    const wd = 3 + rnd() * 22;
    const gr = g.createLinearGradient(0, y0, 0, y0 + len);
    gr.addColorStop(0, "rgba(55,62,72,0)");
    gr.addColorStop(0.35, `rgba(55,62,72,${0.05 + rnd() * 0.13})`);
    gr.addColorStop(1, "rgba(55,62,72,0)");
    g.fillStyle = gr;
    g.fillRect(x, y0, wd, len);
  }

  // damp blotches
  for (let i = 0; i < 60; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 12 + rnd() * 70;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, `rgba(60,66,76,${0.05 + rnd() * 0.14})`);
    rg.addColorStop(1, "rgba(60,66,76,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function makeVent(lenUnits: number): THREE.CanvasTexture {
  const w = Math.max(64, Math.round(lenUnits * 140));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = 40;
  const tex = new THREE.CanvasTexture(c);
  const g = c.getContext("2d");
  if (g) {
    for (let x = 6; x < w - 18; x += 30) {
      g.fillStyle = "rgba(38,46,58,0.92)";
      g.fillRect(x, 12, 18, 14);
      g.fillStyle = "rgba(255,255,255,0.6)";
      g.fillRect(x, 26, 18, 2);
    }
  }
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeBlob(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const tex = new THREE.CanvasTexture(c);
  const g = c.getContext("2d");
  if (g) {
    const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    rg.addColorStop(0, "rgba(20,30,50,0.5)");
    rg.addColorStop(0.55, "rgba(20,30,50,0.18)");
    rg.addColorStop(1, "rgba(20,30,50,0)");
    g.fillStyle = rg;
    g.fillRect(0, 0, 256, 256);
  }
  tex.needsUpdate = true;
  return tex;
}

function planShape(k: number | number[]): THREE.Shape {
  const pts = PLAN.map((p, i) => {
    const kk = Array.isArray(k) ? k[i] : k;
    return new THREE.Vector2(CENTROID[0] + (p[0] - CENTROID[0]) * kk, -(CENTROID[1] + (p[1] - CENTROID[1]) * kk));
  });
  return new THREE.Shape(pts);
}

/* ------------------------------ clock ------------------------------ */

const Clock = ({ dia, x, y }: { dia: number; x: number; y: number }) => {
  const hourRef = useRef<THREE.Group>(null);
  const minRef = useRef<THREE.Group>(null);
  const lastSec = useRef(-1);
  const R = dia / 2;

  useFrame(() => {
    const sec = Math.floor(Date.now() / 1000);
    if (sec === lastSec.current) return;
    lastSec.current = sec;
    const { h, m, s } = lagosTime();
    const mm = m + s / 60;
    const hh = (h % 12) + mm / 60;
    if (minRef.current) minRef.current.rotation.z = -(mm / 60) * Math.PI * 2;
    if (hourRef.current) hourRef.current.rotation.z = -(hh / 12) * Math.PI * 2;
  });

  return (
    <group position={[x, y, 0.03]}>
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6;
        const quarter = k % 3 === 0;
        const len = quarter ? R * 0.3 : R * 0.22;
        const wid = quarter ? R * 0.13 : R * 0.09;
        const rc = R * 0.86 - len / 2;
        return (
          <mesh key={k} position={[Math.sin(a) * rc, Math.cos(a) * rc, 0]} rotation={[0, 0, -a]}>
            <boxGeometry args={[wid, len, 0.05]} />
            <meshStandardMaterial color="#101216" roughness={0.5} metalness={0.3} />
          </mesh>
        );
      })}
      <group ref={hourRef} position={[0, 0, 0.02]}>
        <mesh position={[0, R * 0.26 - R * 0.08, 0]}>
          <boxGeometry args={[R * 0.11, R * 0.52, 0.045]} />
          <meshStandardMaterial color="#0c0d10" roughness={0.45} metalness={0.35} />
        </mesh>
      </group>
      <group ref={minRef} position={[0, 0, 0.05]}>
        <mesh position={[0, R * 0.39 - R * 0.1, 0]}>
          <boxGeometry args={[R * 0.075, R * 0.78, 0.045]} />
          <meshStandardMaterial color="#0c0d10" roughness={0.45} metalness={0.35} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[R * 0.09, R * 0.09, 0.06, 16]} />
        <meshStandardMaterial color="#0c0d10" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  );
};

/* ------------------------------ louvres ----------------------------- */

const slatPalette = [new THREE.Color("#a69dc4"), new THREE.Color("#8e89ab")];

const Louvres = ({ len, yBottom, yTop, seed }: { len: number; yBottom: number; yTop: number; seed: number }) => {
  const data = useMemo(() => buildLouvres(len, yBottom, yTop, seed), [len, yBottom, yTop, seed]);
  const backRef = useRef<THREE.InstancedMesh>(null);
  const slatRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const b = backRef.current;
    if (b) {
      data.backs.forEach((d, i) => {
        p.set(d[0], d[1], 0.012);
        sc.set(d[2], d[3], 1);
        m.compose(p, q, sc);
        b.setMatrixAt(i, m);
      });
      b.instanceMatrix.needsUpdate = true;
    }
    const s = slatRef.current;
    if (s) {
      data.slats.forEach((d, i) => {
        p.set(d[0], d[1], 0.04);
        sc.set(d[2], d[3], 0.05);
        m.compose(p, q, sc);
        s.setMatrixAt(i, m);
        col.copy(slatPalette[d[4]]).multiplyScalar(0.82 + d[5] * 0.3);
        s.setColorAt(i, col);
      });
      s.instanceMatrix.needsUpdate = true;
      if (s.instanceColor) s.instanceColor.needsUpdate = true;
    }
  }, [data]);

  return (
    <group>
      <instancedMesh key={`b${data.backs.length}`} ref={backRef} args={[undefined as any, undefined as any, data.backs.length]} frustumCulled={false}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#2a2838" roughness={0.9} />
      </instancedMesh>
      <instancedMesh key={`s${data.slats.length}`} ref={slatRef} args={[undefined as any, undefined as any, data.slats.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.55} metalness={0.15} />
      </instancedMesh>
    </group>
  );
};

/* ------------------------------ the tower --------------------------- */

const TowerModel = () => {
  const assets = useMemo(() => {
    const wide = makeConcrete(512, 2048, 7, 300);
    const narrow = makeConcrete(256, 2048, 19, 300);
    const vents = FACES.map((f) => (f.i <= 1 ? makeVent(f.len - 0.3) : null));
    const blob = makeBlob();
    const roofGeo = new THREE.ExtrudeGeometry(planShape([1.22, 1.2, 1.2, 1.5, 1.2, 1.2]), { depth: 0.24, bevelEnabled: false }).rotateX(-Math.PI / 2);
    const plinthA = new THREE.ExtrudeGeometry(planShape(1.18), { depth: 0.22, bevelEnabled: false }).rotateX(-Math.PI / 2);
    const plinthB = new THREE.ExtrudeGeometry(planShape(1.1), { depth: 0.55, bevelEnabled: false }).rotateX(-Math.PI / 2);
    const deckGeo = new THREE.ShapeGeometry(planShape(1)).rotateX(-Math.PI / 2);
    return { wide, narrow, vents, blob, roofGeo, plinthA, plinthB, deckGeo };
  }, []);

  useEffect(
    () => () => {
      assets.wide.dispose();
      assets.narrow.dispose();
      assets.vents.forEach((v) => v?.dispose());
      assets.blob.dispose();
      assets.roofGeo.dispose();
      assets.plinthA.dispose();
      assets.plinthB.dispose();
      assets.deckGeo.dispose();
    },
    [assets]
  );

  return (
    <group>
      {/* ground shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshBasicMaterial map={assets.blob} transparent depthWrite={false} />
      </mesh>

      {/* plinth */}
      <mesh geometry={assets.plinthA} receiveShadow>
        <meshStandardMaterial color="#c3cbd2" roughness={0.95} />
      </mesh>
      <mesh geometry={assets.plinthB} position={[0, 0.22, 0]} receiveShadow>
        <meshStandardMaterial color="#cdd4da" roughness={0.95} />
      </mesh>

      {/* walls */}
      {FACES.map((f) => (
        <group key={f.i} position={[f.mx, 0, f.mz]} rotation={[0, f.rotY, 0]}>
          <mesh position={[0, f.wallH / 2, 0]} receiveShadow>
            <planeGeometry args={[f.len, f.wallH]} />
            <meshStandardMaterial map={f.len > 2.5 ? assets.wide : assets.narrow} color="#f6f9ff" roughness={0.95} metalness={0} side={THREE.DoubleSide} />
          </mesh>

          {f.kind === "clock" && (
            <>
              {assets.vents[f.i] && (
                <mesh position={[0, H - 0.35, 0.012]}>
                  <planeGeometry args={[f.len - 0.3, 0.2]} />
                  <meshBasicMaterial map={assets.vents[f.i]!} transparent />
                </mesh>
              )}
              {f.i === 1 ? <Clock dia={1.35} x={-0.35} y={H - 1.75} /> : <Clock dia={0.95} x={0} y={H - 1.5} />}
            </>
          )}

          {f.i === 1 && (
            <mesh position={[0.78, H - 0.8, 0.06]}>
              <cylinderGeometry args={[0.04, 0.04, 0.7, 8]} />
              <meshStandardMaterial color="#9aa0a6" roughness={0.6} metalness={0.4} />
            </mesh>
          )}

          {f.i === 0 && (
            <group position={[0.3, 1.75, 0.03]}>
              <mesh>
                <boxGeometry args={[0.5, 0.26, 0.06]} />
                <meshStandardMaterial color="#3a3f46" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0, 0.035]}>
                <boxGeometry args={[0.4, 0.16, 0.02]} />
                <meshStandardMaterial color="#101317" roughness={0.3} metalness={0.4} />
              </mesh>
            </group>
          )}

          {f.kind === "louvre" && <Louvres len={f.len} yBottom={1.15} yTop={H - 0.7} seed={21 + f.i} />}
        </group>
      ))}

      {/* roof deck + floating cantilever slab */}
      <mesh geometry={assets.deckGeo} position={[0, H, 0]} receiveShadow>
        <meshStandardMaterial color="#7d807e" roughness={1} />
      </mesh>
      <mesh geometry={assets.roofGeo} position={[0, ROOF_Y, 0]} rotation={[0, 0, 0.03]} castShadow receiveShadow>
        <meshStandardMaterial color="#d8d6cc" roughness={0.9} />
      </mesh>

      {/* lightning mast */}
      <mesh position={[0.4, ROOF_Y + 0.12 + 1.3, -0.2]} castShadow>
        <cylinderGeometry args={[0.04, 0.055, 2.6, 10]} />
        <meshStandardMaterial color="#4a4f57" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* the little shrub on the parapet */}
      <group position={[-1.55, H + 0.1, 0.8]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#4a7a3a" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0.14, 0.04, 0.05]} castShadow>
          <icosahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#5a8a46" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[-0.12, 0.03, -0.04]} castShadow>
          <icosahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial color="#3f6c32" roughness={0.9} flatShading />
        </mesh>
      </group>
    </group>
  );
};

/* --------------------------- camera + drag orbit -------------------- */

const Rig = () => {
  const { camera, gl } = useThree();
  const s = useRef({ az: 0, el: -0.22, v: 0, drag: false, x: 0, y: 0, idle: 0, id: -1 });
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const el = gl.domElement;
    const st = s.current;
    const down = (e: PointerEvent) => {
      st.drag = true;
      st.x = e.clientX;
      st.y = e.clientY;
      st.v = 0;
      st.idle = 0;
      st.id = e.pointerId;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    const move = (e: PointerEvent) => {
      if (!st.drag || e.pointerId !== st.id) return;
      const dx = e.clientX - st.x;
      const dy = e.clientY - st.y;
      st.x = e.clientX;
      st.y = e.clientY;
      st.az -= dx * 0.009;
      st.v = -dx * 0.009;
      st.el = Math.min(0.3, Math.max(-0.5, st.el + dy * 0.004));
      st.idle = 0;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== st.id) return;
      st.drag = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [gl]);

  useFrame((_, dt) => {
    const st = s.current;
    const d = Math.min(dt, 0.05);
    if (!st.drag) {
      st.idle += d;
      st.az += st.v;
      st.v *= 0.9;
      if (!reduce.current && st.idle > 1.5) st.az += d * 0.11;
    }
    const R = 24;
    const ce = Math.cos(st.el);
    camera.position.set(Math.sin(st.az) * ce * R, TARGET_Y + Math.sin(st.el) * R, Math.cos(st.az) * ce * R);
    camera.lookAt(0, TARGET_Y, 0);
  });

  return null;
};

/* ------------------------------ public API -------------------------- */

export const TowerScene: FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  // Stop rendering while scrolled out of view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      role="img"
      aria-label="Interactive 3D model of the University of Ibadan clock tower. Drag to rotate."
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ fov: 34, near: 0.5, far: 120, position: [0, 3.4, 24] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <hemisphereLight args={["#cfe2ff", "#8c8466", 1.15]} />
        <directionalLight
          position={[9, 22, 13]}
          intensity={2.7}
          color="#fff2dd"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-16}
          shadow-camera-right={16}
          shadow-camera-top={16}
          shadow-camera-bottom={-16}
          shadow-camera-near={1}
          shadow-camera-far={80}
          shadow-bias={-0.0004}
          shadow-normalBias={0.03}
        />
        <TowerModel />
        <Rig />
      </Canvas>
    </div>
  );
};
