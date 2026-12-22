import {
  BoxGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
} from "three";
import { allSkills } from "./data/skills";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Three.js owns the model, perspective projection, camera and hit tests.
// Paint projected facades to a 2D canvas so the map works without a GPU.
export function createCity(
  canvas: HTMLCanvasElement,
  select: (n: number) => void,
) {
  const ctx = canvas.getContext("2d")!;
  const scene = new Scene(),
    cam = new PerspectiveCamera(38, 1, 0.1, 100),
    ray = new Raycaster();
  const geo = new BoxGeometry(1, 1, 1),
    mat = new MeshBasicMaterial();
  const { cos, sin, PI } = Math,
    sector = PI / 3;
  const towers = allSkills.map(({ index, level, domain }, id) => {
    const n = new Mesh(geo, mat),
      a = domain * sector;
    const side = ((index % 3) - 1) * 1.18,
      depth = 4.98 + Math.floor(index / 3) * 1.16 - 1.5;
    const height = 1.06 * level + 0.24;
    n.scale.set(0.83, height, 0.83);
    n.position.set(
      depth * sin(a) + side * cos(a),
      height * 0.5,
      depth * cos(a) - side * sin(a),
    );
    n.rotation.y = a;
    n.userData = { id, domain, height };
    scene.add(n);
    return n;
  });
  scene.updateMatrixWorld();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    dirty = true,
    w = 1,
    h = 1,
    active = 0,
    hover = -1,
    target = 0.34,
    angle = 0.34,
    down = false,
    drag = false,
    start = 0,
    origin = 0,
    last = 0;
  const journey = { progress: 0 };
  const trigger = gsap.to(journey, {
    progress: 1,
    ease: "none",
    scrollTrigger: {
      trigger: canvas.closest(".tour")!,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.38,
    },
    onUpdate: () => {
      dirty = true;
    },
  });
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const d = Math.min(devicePixelRatio, 2);
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    dirty = true;
  }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  resize();
  const view = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    dirty = true;
  });
  view.observe(canvas);
  type Pt = [number, number];
  const v = new Vector3();
  function pt(x: number, y: number, z: number): Pt {
    v.set(x, y, z).project(cam);
    return [((v.x + 1) * w) / 2, ((1 - v.y) * h) / 2];
  }
  function line(points: Pt[], stroke: string, width = 1, fill?: string) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.stroke();
  }
  function ring(r: number, color: string, from = 0, to = 2 * PI) {
    const path: Pt[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = from + ((to - from) * i) / 96;
      path.push(pt(r * sin(a), 0, r * cos(a)));
    }
    line(path, color, 1.25);
  }
  function glow([x, y]: Pt, r: number, alpha: number) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,44,20," + alpha + ")");
    g.addColorStop(1, "rgba(255,20,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function draw(t: number) {
    if (!visible || !w || !h || document.hidden) return;
    const still = motion.matches;
    if (still && !dirty) return;
    if (!dirty && t - last < 1 / 30) return;
    last = t;
    dirty = false;
    angle += still ? target - angle : (target - angle) * 0.115;
    const p = still ? 0 : journey.progress - 0.52;
    const a = angle + p * .68 + (still || down ? 0 : sin(t * 0.42) * 0.055);
    const radius = 23.8 * Math.max(1, 1.03 / cam.aspect) + p * 5;
    const elevation = 0.56 - p * 0.34;
    cam.position.set(
      sin(a) * radius * cos(elevation),
      1.85 + radius * sin(elevation),
      cos(a) * radius * cos(elevation),
    );
    cam.lookAt(0, 1.85, 0);
    cam.updateMatrixWorld();
    ctx.clearRect(0, 0, w, h);
    for (let i = -13; i <= 13; i++) {
      line([pt(i, 0, -15), pt(i, 0, 15)], "#888fa524", 0.7);
      line([pt(-15, 0, i), pt(15, 0, i)], "#888fa524", 0.7);
    }
    ring(8.15, "#aaaaad80");
    ring(8.32, "#82858e44");
    ring(2.2, "#ffffff45");
    ring(2.04, "#f0343055");
    const district = allSkills[active].domain;
    for (let d = 0; d < 6; d++) {
      const u = d * sector;
      ring(8.58, d === district ? "#ff4a38" : "#ffffff40", u - 0.47, u + 0.47);
      const b = u + 0.524;
      line(
        [
          pt(2.2 * sin(b), 0, 2.2 * cos(b)),
          pt(8.14 * sin(b), 0, 8.14 * cos(b)),
        ],
        "#b4aeaa7a",
        1,
      );
    }
    for (let j = 0; j < 96; j++) {
      const a = (j * PI) / 48,
        r = j % 4 === 0 ? 8.95 : 8.77;
      line(
        [pt(8.64 * sin(a), 0, 8.64 * cos(a)), pt(r * sin(a), 0, r * cos(a))],
        "#ffffff66",
        1,
      );
    }
    const paint = [...towers].sort(
      (u, v) =>
        v.position.distanceToSquared(cam.position) -
        u.position.distanceToSquared(cam.position),
    );
    for (const tower of paint) {
      const { id, domain, height } = tower.userData;
      const hot = id === active,
        focus = hot || id === hover,
        near = domain === district;
      const { x, z } = tower.position,
        b = domain * sector;
      function corner(i: number, y: number, r: number) {
        const dir = b + PI * 0.25 + i * PI * 0.5;
        return pt(x + r * sin(dir), y, z + r * cos(dir));
      }
      const ink = focus ? "#ff9381" : near ? "#ff4b36" : "#9da4b6a6";
      if (hot) glow(pt(x, 0.2, z), w * 0.104, 0.8);
      function block(base: number, top: number, r: number, lit: boolean) {
        const roof = [0, 1, 2, 3].map((i) => corner(i, top, r));
        for (let i = 0; i < 4; i++) {
          const dir = b + (i + 1) * PI * 0.5;
          const dot =
            (cam.position.x - x) * sin(dir) + (cam.position.z - z) * cos(dir);
          if (dot < r * 0.707) continue;
          const j = (i + 1) % 4;
          const dark = i % 2 === 0;
          const color = focus
            ? dark
              ? "#9e1109"
              : "#ff3722"
            : near
              ? dark
                ? "#2d0b0c"
                : "#641818"
              : dark
                ? "#121720"
                : "#242b37";
          const l = corner(i, base, r),
            q = corner(j, base, r);
          line([roof[i], roof[j], q, l], ink, 0.85, color);
          if (lit) {
            const count = Math.floor((top - base) * 4.3);
            const mix = (a: Pt, b: Pt, k: number): Pt => [
              a[0] + k * (b[0] - a[0]),
              a[1] + k * (b[1] - a[1]),
            ];
            for (let f = 1; f < count; f++) {
              const l1 = mix(roof[i], l, f / count),
                l2 = mix(roof[j], q, f / count);
              const on = Math.sin(id * 347 + f * 23 + i * 7) > 0.05;
              line(
                [mix(l1, l2, 0.14), mix(l1, l2, on ? 0.86 : 0.49)],
                focus
                  ? "#ffd8ba"
                  : near
                    ? "#ff826a"
                    : on
                      ? "#dbddedbe"
                      : "#9197a466",
                on ? 1.25 : 0.6,
              );
            }
          }
        }
        line(roof, ink, 1, focus ? "#ffbaa1" : near ? "#ad3628" : "#495262");
      }
      block(0, height * 0.82, 0.58, true);
      block(height * 0.82, height * 0.94, 0.435, false);
      block(height * 0.94, height, 0.28, false);
      const cap = pt(x, height + 0.44, z);
      line([pt(x, height, z), cap], ink, 1);
      if (near || focus) {
        glow(cap, focus ? 16 : 6, 0.8);
        ctx.fillStyle = "#ffece3";
        ctx.fillRect(cap[0] - 1, cap[1] - 1, 2, 2);
      }
    }
    const selected = towers[hover >= 0 ? hover : active];
    const [X, Y] = pt(
      selected.position.x,
      selected.userData.height + 0.44,
      selected.position.z,
    );
    const name = allSkills[selected.userData.id].name;
    ctx.font = "bold " + (w < 460 ? 12 : 14) + "px Body, sans-serif";
    const sw = ctx.measureText(name).width + 20;
    const sx = Math.max(3, Math.min(w - sw - 3, X - sw / 2)),
      sy = Math.max(7, Y - h * 0.165 - 28);
    line(
      [
        [X, Y],
        [X, sy + 28],
      ],
      "#ff765f",
      1.6,
    );
    ctx.fillStyle = "#ee3126";
    ctx.fillRect(sx, sy, sw, 29);
    ctx.fillStyle = "#fff";
    ctx.fillText(name, sx + 10, sy + 19);
    const pulse = still ? 0 : (t % 1.4) / 1.4;
    ctx.beginPath();
    ctx.arc(X, Y, 5 + pulse * 10, 0, 2 * PI);
    ctx.strokeStyle = "rgba(255,99,69," + (1 - pulse) + ")";
    ctx.stroke();
  }
  function pick(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new Vector2(
        ((e.clientX - rect.left) * 2) / w - 1,
        1 - ((e.clientY - rect.top) * 2) / h,
      ),
      cam,
    );
    return ray.intersectObjects(towers, false)[0]?.object.userData.id ?? -1;
  }
  canvas.onpointerdown = (e) => {
    down = true;
    drag = false;
    start = e.clientX;
    origin = angle;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (down && Math.abs(e.clientX - start) > 5) drag = true;
    if (down && drag) {
      target = origin - ((e.clientX - start) * 5) / w;
      angle = target;
      hover = -1;
    } else hover = pick(e);
    canvas.style.cursor = drag ? "grabbing" : hover >= 0 ? "pointer" : "grab";
    dirty = true;
  };
  canvas.onpointerup = (e) => {
    down = false;
    if (!drag) {
      const id = pick(e);
      if (id >= 0) select(id);
    }
    hover = -1;
    drag = false;
    dirty = true;
  };
  canvas.onpointerleave = canvas.onpointercancel = () => {
    hover = -1;
    dirty = true;
    drag = false;
    down = false;
  };
  gsap.ticker.add(draw);
  return {
    focus(id: number) {
      active = id;
      hover = -1;
      dirty = true;
      const dest = allSkills[id].domain * sector + 0.32;
      target = dest + 2 * PI * Math.round((angle - dest) / (2 * PI));
    },
    dispose() {
      gsap.ticker.remove(draw);
      size.disconnect();
      view.disconnect();
      trigger.scrollTrigger?.kill();
      trigger.kill();
      geo.dispose();
      mat.dispose();
      scene.clear();
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onpointerup =
        canvas.onpointerleave =
        canvas.onpointercancel =
          null;
    },
  };
}
