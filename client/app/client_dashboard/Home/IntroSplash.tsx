"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import scrollAnimationLinks from "../../../public/assets/scroll_animation_links/links.json";

let hasPlayedIntro = false;

const IntroSplash = () => {
  const [done, setDone] = useState(() => hasPlayedIntro);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const smoke1Ref = useRef<HTMLDivElement | null>(null);
  const smoke2Ref = useRef<HTMLDivElement | null>(null);
  const smoke3Ref = useRef<HTMLDivElement | null>(null);
  const smoke4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (hasPlayedIntro) return;
    hasPlayedIntro = true;

    const overlay = overlayRef.current;
    if (!overlay) return;

    // Preload initial frames immediately and queue the rest gently so routing stays fast
    const preloadBatch = (start: number, count: number) => {
      const end = Math.min(start + count, scrollAnimationLinks.length);
      for (let i = start; i < end; i += 1) {
        const img = new Image();
        img.src = scrollAnimationLinks[i];
      }
    };
    preloadBatch(0, 30);
    const timer = window.setTimeout(() => preloadBatch(30, scrollAnimationLinks.length - 30), 400);

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    const smokes = [
      { ref: smoke1Ref.current, fromX: -90, fromY: -50 },
      { ref: smoke2Ref.current, fromX: 90, fromY: -40 },
      { ref: smoke3Ref.current, fromX: -70, fromY: 60 },
      { ref: smoke4Ref.current, fromX: 80, fromY: 50 },
    ];

    smokes.forEach(({ ref, fromX, fromY }, idx) => {
      if (!ref) return;
      tl.fromTo(
        ref,
        { x: fromX, y: fromY, scale: 1.5, opacity: 0 },
        {
          x: 0,
          y: 0,
          scale: 0.7,
          opacity: 0.75,
          duration: 0.7,
          ease: "power2.out",
        },
        idx * 0.04
      ).to(
        ref,
        {
          scale: 0.35,
          opacity: 0,
          duration: 0.55,
          ease: "power2.in",
        },
        0.55
      );
    });

    if (logoRef.current) {
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 1.18, filter: "blur(26px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "filter",
        },
        0.25
      );
    }

    // Fade and vanish instead of sliding up
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.75,
        ease: "power2.inOut",
      },
      1.35
    );

    return () => {
      window.clearTimeout(timer);
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#ffffff_0%,#eaebec_28%,#b9babb_65%,#8d8f90_100%)] select-none"
      aria-hidden="true"
    >
      {/* Subtle horizontal light streak matching the studio backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-gradient-to-b from-transparent via-white/70 to-transparent blur-xl" />

      <div className="relative flex items-center justify-center">
        {/* Gathering smoke puffs */}
        <div
          ref={smoke1Ref}
          className="pointer-events-none absolute h-32 w-32 rounded-full bg-white/80 blur-2xl opacity-0"
        />
        <div
          ref={smoke2Ref}
          className="pointer-events-none absolute h-36 w-36 rounded-full bg-neutral-200/80 blur-3xl opacity-0"
        />
        <div
          ref={smoke3Ref}
          className="pointer-events-none absolute h-28 w-28 rounded-full bg-white/75 blur-2xl opacity-0"
        />
        <div
          ref={smoke4Ref}
          className="pointer-events-none absolute h-32 w-32 rounded-full bg-neutral-300/75 blur-3xl opacity-0"
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logoRef}
          src="/assets/images/mongzo_logo_black.png"
          alt="Mongzo"
          className="relative z-10 h-16 w-auto opacity-0 sm:h-20 md:h-24 drop-shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
        />
      </div>
    </div>
  );
};

export default IntroSplash;
