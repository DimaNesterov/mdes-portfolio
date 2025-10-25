"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dodgeRef = useRef<HTMLButtonElement | null>(null);

  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);

  // tune behavior
  const SAFE_RADIUS = 120;
  const STEP = 30;
  const PADDING = 16;
  const BTN_W = 160;
  const BTN_H = 56;

  // detect fine pointer (mouse) vs coarse (touch)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const apply = () => setIsPointerFine(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    // custom start positions (% of container)
    const CALL_X_PERCENT = 50;
    const CALL_Y_PERCENT = 80;

    const startX = (CALL_X_PERCENT / 100) * rect.width - BTN_W / 2;
    const startY = (CALL_Y_PERCENT / 100) * rect.height - BTN_H / 2;

    setPos({ x: startX, y: startY });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !pos) return;

    // only enable dodge on devices with a mouse (fine pointer)
    if (!isPointerFine) return;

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

      if (dist < SAFE_RADIUS) {
        const ux = dx / (dist || 1);
        const uy = dy / (dist || 1);

        let nx = pos.x + ux * STEP;
        let ny = pos.y + uy * STEP;

        const maxX = rect.width - BTN_W - PADDING;
        const maxY = rect.height - BTN_H - PADDING;
        nx = Math.min(Math.max(PADDING, nx), maxX);
        ny = Math.min(Math.max(PADDING, ny), maxY);

        setPos({ x: nx, y: ny });
      }
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [pos, isPointerFine]);

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Global Header (logo) */}
      <header className="px-6 pt-10 mb-8 md:mb-12 text-center">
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
          On small screens: stack with spacing (no overlap).
          On md and up: revert to absolute positioning at your chosen percents.
        */}
        <div className="flex flex-col items-center gap-4 md:block">
          {(() => {
            const EMAIL_X = 50; // %
            const EMAIL_Y = 65; // %
            const CALL_X = 50; // %
            const CALL_Y = 65; // %

            return (
              <>
                {/* Static email CTA */}
                <div
                  className="md:absolute md:transform md:-translate-x-1/2 md:-translate-y-1/2"
                  style={{
                    left: `${EMAIL_X}%`,
                    top: `${EMAIL_Y}%`,
                  }}
                >
                  <a
                    href="mailto:itsmadebydima@gmail.com"
                    className="inline-flex items-center justify-center text-center px-10 py-4 bg-black text-white text-xl font-medium rounded-full hover:bg-neutral-800 transition-colors duration-200"
                    // ensure button has minimum width so text always centers cleanly
                    style={{ minWidth: 220 }}
                  >
                    Write an email
                  </a>
                </div>

                {/* Dodge “Call me” CTA */}
                {pos && (
                  <button
                    ref={dodgeRef}
                    type="button"
                    className="md:absolute inline-flex items-center justify-center text-center px-10 py-4 bg-black text-white text-xl font-medium rounded-full transition-colors duration-200 hover:bg-neutral-800 select-none"
                    style={{
                      // left/top only matter at md+ (absolute); below md they’re ignored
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
                        window.location.href = "tel:+4917632134865";
                      }
                    }}
                  >
                    Call me
                  </button>
                )}
              </>
            );
          })()}
        </div>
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
