"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dodgeRef = useRef<HTMLButtonElement | null>(null);

  // button position (in px) relative to container
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  // tune behavior
  const SAFE_RADIUS = 120; // how close the cursor can get before it flees
  const STEP = 30; // how far it jumps each time
  const PADDING = 16; // keep inside container
  const BTN_W = 160; // approx width of the dodge button (for clamping)
  const BTN_H = 56; // approx height of the dodge button

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    // === custom start positions (percent of container size) ===
    const CALL_X_PERCENT = 50; // left/right
    const CALL_Y_PERCENT = 80; // up/down

    // convert to pixel values
    const startX = (CALL_X_PERCENT / 100) * rect.width - BTN_W / 2;
    const startY = (CALL_Y_PERCENT / 100) * rect.height - BTN_H / 2;

    setPos({ x: startX, y: startY });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !pos) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const btnCenter = {
        x: (pos.x ?? 0) + BTN_W / 2,
        y: (pos.y ?? 0) + BTN_H / 2,
      };
      const cursor = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      const dx = btnCenter.x - cursor.x;
      const dy = btnCenter.y - cursor.y;
      const dist = Math.hypot(dx, dy);

      // only move if cursor is within the safe radius
      if (dist < SAFE_RADIUS) {
        // unit vector away from cursor
        const ux = dx / (dist || 1);
        const uy = dy / (dist || 1);

        // propose a new position by stepping away
        let nx = pos.x + ux * STEP;
        let ny = pos.y + uy * STEP;

        // clamp inside container
        const maxX = rect.width - BTN_W - PADDING;
        const maxY = rect.height - BTN_H - PADDING;
        nx = Math.min(Math.max(PADDING, nx), maxX);
        ny = Math.min(Math.max(PADDING, ny), maxY);

        // update (no return to original; it “stays”)
        setPos({ x: nx, y: ny });
      }
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [pos]);

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Global Header (logo) */}
      <header className="px-6 pt-10 text-center">
        <Link href="/" passHref>
          <Image
            src="/logo.svg"
            alt="Dima Nesterov logo"
            width={700}
            height={300}
            priority
            className="mx-auto h-auto w-72 md:w-[150px] lg:w-[400px] hover:opacity-80 transition-opacity duration-200"
          />
        </Link>
      </header>

      {/* Centered playground for the two CTAs */}
      <section
        ref={containerRef}
        className="relative w-full max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24"
        style={{ minHeight: "60vh" }}
      >
        {/*
    Position controls:
    These numbers represent percentage offsets inside the section
    (0–100). You can fine-tune them freely.
  */}
        {(() => {
          const EMAIL_X = 50; // ← move left/right (%)
          const EMAIL_Y = 65; // ← move up/down (%)
          const CALL_X = 50; // ← move left/right (%)
          const CALL_Y = 65; // ← move up/down (%)
          return (
            <>
              {/* Static email CTA */}
              <div
                className="absolute"
                style={{
                  left: `${EMAIL_X}%`,
                  top: `${EMAIL_Y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <a
                  href="mailto:dima.nesterov@outlook.com"
                  className="inline-block px-10 py-4 bg-black text-white text-xl font-medium rounded-full hover:bg-neutral-800 transition-colors duration-200"
                >
                  Write an email
                </a>
              </div>

              {/* Dodge “Call me” CTA */}
              {pos && (
                <button
                  ref={dodgeRef}
                  type="button"
                  className="absolute inline-block px-10 py-4 bg-black text-white text-xl font-medium rounded-full transition-colors duration-200 hover:bg-neutral-800 select-none"
                  style={{
                    left: pos.x ?? `${CALL_X}%`,
                    top: pos.y ?? `${CALL_Y}%`,
                    width: BTN_W,
                    height: BTN_H,
                  }}
                  onClick={() => {
                    if (
                      typeof window !== "undefined" &&
                      /Mobi|Android/i.test(navigator.userAgent)
                    ) {
                      window.location.href = "tel:+491234567890";
                    }
                  }}
                >
                  Call me
                </button>
              )}
            </>
          );
        })()}
      </section>

      {/* Footer */}
      <footer className="px-6 py-48 text-xs text-neutral-500 text-center mt-24">
        <div className="mb-10">
          <Link href="/" passHref>
            <Image
              src="/logo.svg"
              alt="Dima Nesterov logo"
              width={700}
              height={300}
              priority
              className="mx-auto h-auto w-72 md:w-[150px] lg:w-[400px] hover:opacity-80 transition-opacity duration-200"
            />
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Dima Nesterov</p>
      </footer>
    </main>
  );
}
