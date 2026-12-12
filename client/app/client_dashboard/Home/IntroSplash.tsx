"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import scrollAnimationLinks from "../../../public/assets/scroll_animation_links/links.json";

const IntroSplash = () => {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const smoke1Ref = useRef<HTMLDivElement | null>(null);
  const smoke2Ref = useRef<HTMLDivElement | null>(null);
  const smoke3Ref = useRef<HTMLDivElement | null>(null);
  const smoke4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Lock page scrolling (both html and body) while the intro is on screen.
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Play the announcement sound together with the logo animation.
    const audio = new Audio("/assets/sound/announcement.mp3");
    audio.preload = "auto";
    audio.volume = 0.7;
    audioRef.current = audio;

    let finished = false;
    let safetyTimer = 0;

    function removeInteractionFallback() {
      window.removeEventListener("pointerdown", playOnInteraction);
      window.removeEventListener("keydown", playOnInteraction);
      window.removeEventListener("touchstart", playOnInteraction);
    }
    function playOnInteraction() {
      removeInteractionFallback();
      audio.play().catch(() => {});
    }

    // Keep the splash on screen until the announcement finishes, then fade out.
    function fadeOut() {
      if (finished) return;
      finished = true;
      window.clearTimeout(safetyTimer);
      removeInteractionFallback();
      audio.removeEventListener("ended", fadeOut);
      audio.pause();
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.75,
        ease: "power2.inOut",
        onComplete: () => {
          document.documentElement.style.overflow = previousHtmlOverflow;
          document.body.style.overflow = previousBodyOverflow;
          setDone(true);
        },
      });
    }

    audio.addEventListener("ended", fadeOut);
    // Once the sound starts, guard against a missed "ended" event so the
    // splash can never get stuck on screen.
    audio.addEventListener(
      "playing",
      () => {
        const seconds =
          Number.isFinite(audio.duration) && audio.duration > 0
            ? audio.duration
            : 20;
        window.clearTimeout(safetyTimer);
        safetyTimer = window.setTimeout(fadeOut, seconds * 1000 + 800);
      },
      { once: true }
    );

    // Browsers may block autoplay until the visitor interacts, so fall back
    // to playing on the first tap, click or key press. If they never interact,
    // fade the splash after a short pause so the page is never stuck.
    audio.play().catch(() => {
      window.addEventListener("pointerdown", playOnInteraction, { once: true });
      window.addEventListener("keydown", playOnInteraction, { once: true });
      window.addEventListener("touchstart", playOnInteraction, { once: true });
      safetyTimer = window.setTimeout(fadeOut, 4500);
    });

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

    const tl = gsap.timeline();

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
        { opacity: 0.5, scale: 1.08, filter: "blur(14px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "power3.out",
          clearProps: "filter",
        },
        0
      );
    }

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safetyTimer);
      removeInteractionFallback();
      audio.removeEventListener("ended", fadeOut);
      audio.pause();
      audioRef.current = null;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex h-screen w-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#ffffff_0%,#eaebec_28%,#b9babb_65%,#8d8f90_100%)] select-none"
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
          style={{ opacity: 0.5, filter: "blur(14px)", transform: "scale(1.08)" }}
          className="relative z-10 h-16 w-auto sm:h-20 md:h-24 drop-shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
        />
      </div>
    </div>
  );
};

export default IntroSplash;
