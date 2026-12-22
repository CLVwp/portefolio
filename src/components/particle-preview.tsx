import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/lang-provider";

const radius = 0.1;
const dt = 1 / 120;

// Small browser adaptation of world/spawn.rs and engine/config.rs.
function spawn() {
  const count = 156;
  const spread = radius * Math.cbrt(count / 0.4);
  const random = () => Math.random() * 2 - 1;
  return Array.from({ length: count }, (_, i) => ({
    x: random() * spread,
    y: 1 + random() * spread,
    z: random() * spread,
    vx: random() * 2,
    vy: 5 * (0.7 + 0.3 * random()),
    vz: random() * 2,
    cube: i % 2 === 0,
  }));
}

type Cloud = ReturnType<typeof spawn>;

function step(cloud: Cloud, gravity: number) {
  for (const p of cloud) {
    p.vy -= gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z += p.vz * dt;
    if (p.y < radius) {
      p.y = radius;
      p.vy = Math.abs(p.vy) * 0.75;
      p.vx *= 0.9;
      p.vz *= 0.9;
    }
  }
  // Equal-mass contacts. Cubes use a bounding sphere in this preview.
  for (const [i, a] of cloud.entries()) {
    for (let j = 0; j < i; j++) {
      const b = cloud[j];
      if (!b) continue;
      const x = a.x - b.x,
        y = a.y - b.y,
        z = a.z - b.z;
      const d2 = x * x + y * y + z * z;
      if (d2 >= 4 * radius * radius || d2 === 0) continue;
      const offset = radius / Math.sqrt(d2) - 0.5;
      const approach =
        (a.vx - b.vx) * x + (a.vy - b.vy) * y + (a.vz - b.vz) * z;
      const impulse = (-0.5 * (1 + 0.6) * Math.min(0, approach)) / d2;
      a.x += offset * x;
      a.y += offset * y;
      a.z += offset * z;
      b.x -= offset * x;
      b.y -= offset * y;
      b.z -= offset * z;
      a.vx += impulse * x;
      a.vy += impulse * y;
      a.vz += impulse * z;
      b.vx -= impulse * x;
      b.vy -= impulse * y;
      b.vz -= impulse * z;
    }
  }
}

function draw(ctx: CanvasRenderingContext2D, cloud: Cloud, yaw: number) {
  const { width: w, height: h } = ctx.canvas;
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw);
  function project(x: number, y: number, z: number) {
    const depth = cos * z - sin * x;
    const k =
      Math.min(w, h) / Math.max(0.1, 5.6 + 0.94 * depth - 0.34 * (y - 1.25));
    return {
      x: w / 2 + k * (x * cos + z * sin),
      y: h / 2 - k * (0.94 * (y - 1.25) + 0.34 * depth),
      k,
    };
  }
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "hsla(198,40%,50%,.35)";
  ctx.lineWidth = h / 240;
  ctx.beginPath();
  for (let i = -8; i <= 8; i++) {
    for (const axis of [true, false]) {
      for (let j = -8; j <= 8; j++) {
        const p = project(axis ? i : j, 0, axis ? j : i);
        if (j === -8) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
    }
  }
  ctx.stroke();
  const bodies = cloud.map((p) => ({
    ...project(p.x, p.y, p.z),
    cube: p.cube,
  }));
  for (const { x, y, k, cube } of bodies.sort((a, b) => a.k - b.k)) {
    const r = Math.max(h / 128, radius * k);
    if (x < -r || y < -r || x > w + r || y > h + r) continue;
    if (cube) {
      for (let face = 0; face < 3; face++) {
        ctx.fillStyle = ["#ffbc74", "#f68d33", "#ba551a"][face] ?? "#fa9235";
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let v = 0; v <= 2; v++) {
          const angle = ((face * 2 + v - 1) * Math.PI) / 3;
          ctx.lineTo(x + r * Math.sin(angle), y - r * Math.cos(angle));
        }
        ctx.fill();
      }
    } else {
      const shade = ctx.createRadialGradient(
        x - r * 0.35,
        y - r * 0.4,
        0,
        x,
        y,
        r,
      );
      shade.addColorStop(0, "#ccf6ff");
      shade.addColorStop(0.45, "#3dd6fa");
      shade.addColorStop(1, "#1176a6");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}

export function ParticlePreview() {
  const { lang, t } = useLang();
  const fr = lang === "fr";
  const canvas = useRef<HTMLCanvasElement>(null);
  const gravity = useRef(9.81);
  const yaw = useRef(0.52);
  const cloud = useRef<Cloud>([]);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!!entry?.isIntersecting),
    );
    observer.observe(el);
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 2);
      el.width = el.clientWidth * scale;
      el.height = el.clientHeight * scale;
      const ctx = el.getContext("2d");
      if (ctx) draw(ctx, cloud.current, yaw.current);
    });
    resize.observe(el);
    return () => {
      observer.disconnect();
      resize.disconnect();
    };
  }, []);

  const restart = useCallback(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    cloud.current = spawn();
    for (let i = 0; i < 36; i++) step(cloud.current, gravity.current);
    draw(ctx, cloud.current, yaw.current);
  }, []);

  useEffect(restart, [restart]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || paused || !visible) return;
    let frame = 0,
      last = performance.now();
    function tick(now: number) {
      if (!ctx) return;
      last = Math.max(last, now - 50);
      while (now - last >= dt * 1000) {
        step(cloud.current, gravity.current);
        last += dt * 1000;
      }
      if (cloud.current.every((p) => p.y < 0.4)) cloud.current = spawn();
      draw(ctx, cloud.current, yaw.current);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, visible]);

  function orbit(dx: number) {
    yaw.current += dx;
    const ctx = canvas.current?.getContext("2d");
    if (ctx) draw(ctx, cloud.current, yaw.current);
  }
  return (
    <div className="bg-[#0b0e14] font-mono text-xs text-slate-200">
      <div className="flex h-11 items-center justify-between bg-[#171d25] px-4">
        <span className="text-sky-300">{fr ? "Aperçu 3D" : "3D preview"}</span>
        <button
          type="button"
          className="h-full cursor-pointer px-2 hover:text-sky-300 focus-visible:outline-white"
          onClick={() => setPaused(!paused)}
        >
          {paused ? (fr ? "Lecture" : "Play") : "Pause"}
        </button>
        <button
          type="button"
          className="h-full cursor-pointer hover:text-sky-300 focus-visible:outline-white"
          onClick={restart}
        >
          {fr ? "Relancer" : "Restart"} ↻
        </button>
      </div>
      <canvas
        ref={canvas}
        className="block h-56 w-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label={
          fr
            ? "Sphères et cubes en collision. Glisser pour tourner."
            : "Colliding spheres and cubes. Drag to rotate."
        }
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            orbit(e.movementX * 0.012);
        }}
      />
      <div className="flex h-[52px] items-center gap-2 px-3">
        <button
          type="button"
          aria-label={fr ? "Tourner à gauche" : "Rotate left"}
          onClick={() => orbit(-0.3)}
          className="cursor-pointer p-2 text-lg focus-visible:outline-white"
        >
          ↶
        </button>
        <button
          type="button"
          aria-label={fr ? "Tourner à droite" : "Rotate right"}
          onClick={() => orbit(0.3)}
          className="cursor-pointer p-2 text-lg focus-visible:outline-white"
        >
          ↷
        </button>
        <label className="flex min-w-0 flex-1 items-center gap-3">
          {t.home.particleLabel}
          <input
            type="range"
            min="5"
            max="20"
            step="0.01"
            defaultValue="9.81"
            className="min-w-0 flex-1 accent-sky-400"
            onChange={(e) => {
              gravity.current = e.currentTarget.valueAsNumber;
            }}
          />
        </label>
      </div>
    </div>
  );
}
