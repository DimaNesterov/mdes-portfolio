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
  labelSize?: number; // 👈 for About/Contact font size
  textBoxScale?: number; // 👈 for clickable box scale
};

export default function FloatingIconsCanvas({
  projects,
}: {
  projects: Project[];
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const engine = Engine.create();
    engine.gravity.y = 0;

    const render = Render.create({
      element: mountRef.current,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "#ffffff",
      },
    });

    if (render.canvas) {
      render.canvas.style.border = "none";
      render.canvas.style.outline = "none";
      render.canvas.style.boxShadow = "none";
      render.canvas.style.display = "block";
    }

    const walls = [
      Bodies.rectangle(width / 2, -25, width, 50, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(width / 2, height + 25, width, 50, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(-25, height / 2, 50, height, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(width + 25, height / 2, 50, height, {
        isStatic: true,
        render: { visible: false },
      }),
    ];

    // distribute icons horizontally if no manual x/y given
    const gap = width / (projects.length + 1);

    const bodies = projects.map((p, i) => {
      // Base radius for icons
      const radius = p.size ?? 50;

      // Base coordinates
      let x = gap * (i + 1);
      let y = height / 2;

      if (typeof p.x === "number") x = p.x;
      if (typeof p.y === "number") y = p.y;

      // Special positioning for About / Contact
      if (p.slug === "about") {
        x = width / 2 - 80;
        y = height * 0.45;
      }
      if (p.slug === "contact") {
        x = width / 2 + 80;
        y = height * 0.45;
      }

      let body;

      if (!p.iconUrl) {
        // TEXT LABEL BODY (About / Contact)
        const fontSize = p.labelSize ?? 22;
        const scale = p.textBoxScale ?? 1.0;
        const textWidth = p.label.length * fontSize * 0.4 * scale;
        const textHeight = fontSize * 1 * scale;

        body = Bodies.rectangle(x, y, textWidth, textHeight, {
          restitution: 0.85,
          frictionAir: 0.025,
          density: 5,
          render: { visible: false },
          chamfer: { radius: 5 },
          plugin: { project: p, fontSize } as any,
        });

        (body as any).isTextLabel = true;
      } else {
        // ICON BODY (image sprite)
        body = Bodies.circle(x, y, radius, {
          restitution: 0.85,
          frictionAir: 0.025,
          density: 5,
          render: {
            sprite: {
              texture: p.iconUrl,
              xScale: (radius * 2) / 128,
              yScale: (radius * 2) / 128,
            },
          },
          plugin: { project: p } as any,
        });
      }

      return body;
    });

    World.add(engine.world, [...walls, ...bodies]);

    // Mouse drag + click
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    World.add(engine.world, mouseConstraint);
    (render as any).mouse = mouse;

    // Cursor hover detection
    render.canvas.addEventListener("mousemove", () => {
      let isHovering = false;

      bodies.forEach((b) => {
        if ((b as any).isTextLabel) {
          const { min, max } = b.bounds;
          if (
            mouse.position.x >= min.x &&
            mouse.position.x <= max.x &&
            mouse.position.y >= min.y &&
            mouse.position.y <= max.y
          ) {
            isHovering = true;
          }
        } else {
          const r = (b as any).circleRadius;
          if (Vector.magnitude(Vector.sub(b.position, mouse.position)) <= r) {
            isHovering = true;
          }
        }
      });

      render.canvas.style.cursor = isHovering ? "pointer" : "default";
    });

    // Click handler
    let downPos: { x: number; y: number } | null = null;

    render.canvas.addEventListener("mousedown", (e: MouseEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    });

    render.canvas.addEventListener("mouseup", (e: MouseEvent) => {
      if (!downPos) return;
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (moved > 6) return;

      const hit = bodies.find((b) => {
        if ((b as any).isTextLabel) {
          const { min, max } = b.bounds;
          return (
            mouse.position.x >= min.x &&
            mouse.position.x <= max.x &&
            mouse.position.y >= min.y &&
            mouse.position.y <= max.y
          );
        } else {
          const r = (b as any).circleRadius;
          return Vector.magnitude(Vector.sub(b.position, mouse.position)) <= r;
        }
      });

      if (hit) {
        const proj = (hit as any).plugin.project as Project;
        if (proj.slug === "about") {
          router.push("/about");
        } else if (proj.slug === "contact") {
          router.push("/contact");
        } else {
          router.push(`/projects/${proj.slug}`);
        }
      }
    });

    // Draw text labels
    Matter.Events.on(render, "afterRender", () => {
      const ctx = render.context;
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      bodies.forEach((b) => {
        if ((b as any).isTextLabel) {
          const proj = (b as any).plugin.project as Project;
          const fontSize = proj.labelSize ?? 22;
          ctx.font = `bold ${fontSize}px Inter, sans-serif`;
          ctx.fillText(proj.label, b.position.x, b.position.y);
        }
      });
    });

    // Start Matter.js engine + renderer
    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    // Cleanup on unmount
    return () => {
      Render.stop(render);
      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
      render.canvas.remove();
    };
  }, [projects, router]);

  // ✅ return JSX — outside useEffect
  return (
    <div
      ref={mountRef}
      className="w-full h-[70vh]"
      style={{ border: "none", outline: "none" }}
    />
  );
}
