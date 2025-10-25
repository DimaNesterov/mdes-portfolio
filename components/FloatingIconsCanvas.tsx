"use client";

import React, { useEffect, useRef } from "react";
import Matter, {
  Engine,
  Render,
  World,
  Bodies,
  Mouse,
  MouseConstraint,
  Runner,
  Vector,
  Events,
} from "matter-js";
import { useRouter } from "next/navigation";

type Project = {
  id: string;
  slug: string;
  label: string;
  iconUrl: string | null;
  x?: number;
  y?: number;
  size?: number;
  labelSize?: number;
  textBoxScale?: number;
};

// Preload icons so sprites never try to draw "broken" images
async function preload(srcs: string[]): Promise<void> {
  const loaders = srcs.map(
    (src) =>
      new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = src;
      })
  );
  try {
    await Promise.all(loaders);
  } catch {
    // If any image fails, continue; failed sprites just won't render
  }
}

export default function FloatingIconsCanvas({
  projects,
}: {
  projects: Project[];
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!mountRef.current) return;

    let cleanedUp = false;
    const container = mountRef.current;

    let width = container.clientWidth;
    let height = container.clientHeight;

    const engine = Engine.create();
    engine.gravity.y = 0;

    const render = Render.create({
      element: container,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "#ffffff",
        pixelRatio:
          typeof window !== "undefined"
            ? Math.max(1, window.devicePixelRatio || 1)
            : 1,
      },
    });

    if (render.canvas) {
      Object.assign(render.canvas.style, {
        border: "none",
        outline: "none",
        boxShadow: "none",
        display: "block",
      });
    }

    const makeWalls = (w: number, h: number) => [
      Bodies.rectangle(w / 2, -25, w, 50, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(w / 2, h + 25, w, 50, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(-25, h / 2, 50, h, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(w + 25, h / 2, 50, h, {
        isStatic: true,
        render: { visible: false },
      }),
    ];

    // ---- NEW: helpers for responsive centering bias ----
    const DESIGN_W = 1440;
    const DESIGN_H = 900;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const centerBiasForWidth = (w: number) => {
      const hi = 1200;
      const lo = 480;
      return clamp01((hi - w) / (hi - lo));
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const positioners = (w: number, h: number) => {
      // Only count ICON items (with iconUrl) when spacing across width
      const iconProjects = projects.filter((p) => !!p.iconUrl);
      const iconsCount = iconProjects.length;

      // Map project.id -> index among icons
      const iconIndexMap = new Map<string, number>();
      iconProjects.forEach((p, idx) => iconIndexMap.set(p.id, idx));

      const globalGap = w / (projects.length + 1);
      const bias = centerBiasForWidth(w); // 0..1 pull toward center on small screens

      return projects.map((p, i) => {
        // Manual position scaled from authoring canvas
        const manualX =
          typeof p.x === "number" ? (p.x / DESIGN_W) * w : globalGap * (i + 1);
        const manualY = typeof p.y === "number" ? (p.y / DESIGN_H) * h : h / 2;

        // Centered fallback:
        // - Icons spaced using only iconsCount
        // - Non-icons use global spacing (or special cases below)
        let centeredX: number;
        if (p.iconUrl && iconsCount > 0) {
          const idx = iconIndexMap.get(p.id)!; // 0..iconsCount-1
          let norm = (idx + 1) / (iconsCount + 1); // 1/(n+1)..n/(n+1)
          // On very small widths, squeeze toward center so they don't hug edges
          if (w < 500) {
            norm = 0.5 + (norm - 0.5) * 0.5; // e.g., 33%→42%, 66%→58% for 2 icons
          }
          centeredX = w * norm;
        } else {
          centeredX = globalGap * (i + 1);
        }
        const centeredY = h * 0.5;

        // Blend manual and centered based on width
        let x = lerp(manualX, centeredX, bias);
        let y = lerp(manualY, centeredY, bias);

        // Special positions for About / Contact
        if (p.slug === "about") {
          x = w / 2 - Math.min(100, w * 0.08);
          y = h * 0.45;
        }
        if (p.slug === "contact") {
          x = w / 2 + Math.min(100, w * 0.08);
          y = h * 0.45;
        }

        // Start fully visible
        x = Math.max(40, Math.min(w - 40, x));
        y = Math.max(40, Math.min(h - 40, y));

        return { p, x, y };
      });
    };

    // Accurate text measurement for proper hitboxes
    const measureText = (
      ctx: CanvasRenderingContext2D,
      text: string,
      fontPx: number
    ) => {
      ctx.save();
      ctx.font = `bold ${fontPx}px Inter, sans-serif`;
      const w = ctx.measureText(text).width;
      ctx.restore();
      return w;
    };

    const spriteUrls = projects
      .filter((p) => p.iconUrl)
      .map((p) => p.iconUrl!) as string[];

    let bodies: Matter.Body[] = [];
    let mouse: Matter.Mouse;
    let mouseConstraint: Matter.MouseConstraint;
    let ro: ResizeObserver | null = null;
    let runner: Matter.Runner | null = null;

    const build = async () => {
      await preload(spriteUrls);
      if (cleanedUp) return;

      const walls = makeWalls(width, height);
      World.add(engine.world, walls);

      const pos = positioners(width, height);

      // 🔧 Responsive scale factor based on viewport width
      const computeScale = (w: number) => {
        if (w < 400) return 0.55; // very small phones (iPhone SE)
        if (w < 600) return 0.7; // small phones
        if (w < 900) return 0.85; // large phones / small tablets
        return 1.0; // desktops & large tablets
      };
      let scaleFactor = computeScale(width);

      bodies = pos.map(({ p, x, y }) => {
        // Icons
        const baseRadius = (p.size ?? 60) * scaleFactor; // stronger scaling for small screens

        if (!p.iconUrl) {
          // Text labels (About / Contact)
          const fontSize = Math.max(12, (p.labelSize ?? 24) * scaleFactor);
          const scale = p.textBoxScale ?? 1.0;
          const ctx = render.context;

          const textW = measureText(ctx, p.label, fontSize) * scale;
          const textH = fontSize * 1.2 * scale;

          const rect = Bodies.rectangle(x, y, textW, textH, {
            restitution: 0.85,
            frictionAir: 0.025,
            density: 5,
            render: { visible: false },
            chamfer: { radius: 6 },
            plugin: { project: p, fontSize, isTextLabel: true } as any,
          });
          (rect as any).isTextLabel = true;
          return rect;
        }

        const circ = Bodies.circle(x, y, baseRadius, {
          restitution: 0.85,
          frictionAir: 0.025,
          density: 5,
          render: {
            sprite: {
              texture: p.iconUrl!,
              xScale: (baseRadius * 2) / 128,
              yScale: (baseRadius * 2) / 128,
            },
          },
          plugin: { project: p } as any,
        });
        return circ;
      });

      World.add(engine.world, bodies);

      // Mouse / Touch
      mouse = Mouse.create(render.canvas);
      // Remove default wheel listeners to avoid passive warning on mobile
      (mouse as any).element.removeEventListener(
        "mousewheel",
        (mouse as any).mousewheel
      );
      (mouse as any).element.removeEventListener(
        "DOMMouseScroll",
        (mouse as any).mousewheel
      );

      mouseConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      World.add(engine.world, mouseConstraint);
      (render as any).mouse = mouse;

      // Hover cursor (throttled via rAF)
      const onMove = (() => {
        let ticking = false;
        return () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            if (!render.canvas) return;
            let isHovering = false;
            const pos = mouse.position;

            for (const b of bodies) {
              if ((b as any).isTextLabel) {
                const { min, max } = b.bounds;
                if (
                  pos.x >= min.x &&
                  pos.x <= max.x &&
                  pos.y >= min.y &&
                  pos.y <= max.y
                ) {
                  isHovering = true;
                  break;
                }
              } else {
                const r = (b as any).circleRadius;
                if (Vector.magnitude(Vector.sub(b.position, pos)) <= r) {
                  isHovering = true;
                  break;
                }
              }
            }
            render.canvas.style.cursor = isHovering ? "pointer" : "default";
          });
        };
      })();

      render.canvas.addEventListener("mousemove", onMove, { passive: true });

      // Click / tap (ignore drags)
      let downPos: { x: number; y: number } | null = null;

      const onDown = (e: MouseEvent | TouchEvent) => {
        if (e instanceof MouseEvent) {
          downPos = { x: e.clientX, y: e.clientY };
        } else if (e.touches && e.touches[0]) {
          downPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
      };

      const onUp = (e: MouseEvent | TouchEvent) => {
        if (!downPos) return;
        let up: { x: number; y: number } | null = null;

        if (e instanceof MouseEvent) {
          up = { x: e.clientX, y: e.clientY };
        } else if (e.changedTouches && e.changedTouches[0]) {
          up = {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
          };
        }
        if (!up) return;

        const moved = Math.hypot(up.x - downPos.x, up.y - downPos.y);
        downPos = null;
        if (moved > 8) return;

        const pos = mouse.position;
        const hit = bodies.find((b) => {
          if ((b as any).isTextLabel) {
            const { min, max } = b.bounds;
            return (
              pos.x >= min.x &&
              pos.x <= max.x &&
              pos.y >= min.y &&
              pos.y <= max.y
            );
          } else {
            const r = (b as any).circleRadius;
            return Vector.magnitude(Vector.sub(b.position, pos)) <= r;
          }
        });

        if (hit) {
          const proj = (hit as any).plugin.project as Project;
          if (proj.slug === "about") router.push("/about");
          else if (proj.slug === "contact") router.push("/contact");
          else router.push(`/projects/${proj.slug}`);
        }
      };

      render.canvas.addEventListener("mousedown", onDown);
      render.canvas.addEventListener("mouseup", onUp);
      render.canvas.addEventListener("touchstart", onDown, { passive: true });
      render.canvas.addEventListener("touchend", onUp);

      // Draw labels every frame
      Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.fillStyle = "#000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // ⚠️ Recompute scaleFactor here in case width changed
        const currentScale = ((): number => {
          if (width < 400) return 0.55;
          if (width < 600) return 0.7;
          if (width < 900) return 0.85;
          return 1.0;
        })();

        for (const b of bodies) {
          if ((b as any).isTextLabel) {
            const proj = (b as any).plugin.project as Project;
            const fontSize = Math.max(
              12,
              (proj.labelSize ?? 24) * currentScale
            );
            ctx.font = `bold ${fontSize}px Inter, sans-serif`;
            ctx.fillText(proj.label, b.position.x, b.position.y);
          }
        }
      });

      // Start engine & renderer (always animate)
      runner = Runner.create();
      Runner.run(runner, engine);
      Render.run(render);

      // Resize handler
      const resize = () => {
        if (!container || !render.canvas) return;

        width = container.clientWidth;
        height = container.clientHeight;

        render.options.width = width;
        render.options.height = height;
        render.options.pixelRatio = Math.max(1, window.devicePixelRatio || 1);
        render.canvas.width = width * render.options.pixelRatio!;
        render.canvas.height = height * render.options.pixelRatio!;
        render.canvas.style.width = `${width}px`;
        render.canvas.style.height = `${height}px`;

        // Clamp bodies into view
        for (const b of bodies) {
          const margin = (b as any).circleRadius ? (b as any).circleRadius : 40;
          b.position.x = Math.max(
            margin,
            Math.min(width - margin, b.position.x)
          );
          b.position.y = Math.max(
            margin,
            Math.min(height - margin, b.position.y)
          );
        }

        // Recreate walls to match new bounds
        const statics = engine.world.bodies.filter((b) => b.isStatic);
        World.remove(engine.world, statics);
        World.add(engine.world, makeWalls(width, height));
      };

      ro = new ResizeObserver(resize);
      ro.observe(container);
      window.addEventListener("orientationchange", resize);

      // Attach cleanup to render for unmount
      (render as any)._cleanupHandlers = {
        onMove,
        onDown,
        onUp,
        resize,
      };
    };

    build();

    // Cleanup on unmount
    return () => {
      if (cleanedUp) return;
      cleanedUp = true;

      try {
        if (ro) ro.disconnect();
        window.removeEventListener(
          "orientationchange",
          (render as any)._cleanupHandlers?.resize
        );
        if (render.canvas) {
          const h = (render as any)._cleanupHandlers;
          if (h) {
            render.canvas.removeEventListener("mousemove", h.onMove);
            render.canvas.removeEventListener("mousedown", h.onDown);
            render.canvas.removeEventListener("mouseup", h.onUp);
            render.canvas.removeEventListener("touchstart", h.onDown);
            render.canvas.removeEventListener("touchend", h.onUp);
          }
        }
      } finally {
        Render.stop(render);
        if (runner) Runner.stop(runner);
        World.clear(engine.world, false);
        Engine.clear(engine);
        render.canvas.remove();
      }
    };
  }, [projects, router]);

  return (
    <div
      ref={mountRef}
      className="w-full h-[70vh] md:h-[75vh] lg:h-[70vh]"
      style={{
        height: "70svh", // stabilizes on mobile when address bar shows/hides
        border: "none",
        outline: "none",
        touchAction: "none", // lets you drag bodies without scrolling the page
      }}
    />
  );
}
