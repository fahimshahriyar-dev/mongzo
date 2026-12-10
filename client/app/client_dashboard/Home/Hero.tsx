"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaPlane, FaHotel, FaCar, FaSimCard, FaShieldAlt } from "react-icons/fa";

const FRAME_COUNT = 300;

const HERO_TABS = [
  { id: "hotels", label: "Hotels", icon: FaHotel },
  { id: "flights", label: "Flights", icon: FaPlane },
  { id: "cars", label: "Cars", icon: FaCar },
  { id: "esim", label: "E-Sim", icon: FaSimCard },
  { id: "insurance", label: "Travel Insurance", icon: FaShieldAlt },
] as const;

const GooglePlayIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
    <path
      fill="#00c3ff"
      d="M99.6 25.8C92 33.8 88 46.5 88 63v386c0 16.5 4 29.2 11.6 37.2l.9.9 216.3-216.2v-30.4L100.5 24.9l-.9.9z"
    />
    <path
      fill="#ffce00"
      d="M388.4 363.5l-72.3-72.3v-30.4l72.3-72.2 1.6.9 85.6 48.6c24.4 13.9 24.4 36.5 0 50.4l-85.6 48.6-1.6.9z"
    />
    <path
      fill="#ff3a44"
      d="M390 362.6l-73.9-73.8L99.6 488.3c8 8.5 21.2 9.5 36.1 1l254.3-144.4z"
    />
    <path
      fill="#00e676"
      d="M390 149.4L135.7 5c-14.9-8.5-28.1-7.5-36.1 1l216.5 216.4 73.9-73.8z"
    />
  </svg>
);

const AppStoreIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="mongzo-appstore-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1ac8ff" />
        <stop offset="100%" stopColor="#0d7bff" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="5.5" fill="url(#mongzo-appstore-grad)" />
    <path
      d="M12 5.6L16.8 18.4M12 5.6L7.2 18.4M8.7 14.4H15.3"
      fill="none"
      stroke="#fff"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const frameSrc = (index: number) =>
  `/assets/scroll_animation/ezgif-frame-${String(index + 1).padStart(3, "0")}.webp`;

// Splits each line into words so GSAP can reveal them one by one
const RevealLines = ({ lines }: { lines: string[] }) => (
  <>
    {lines.map((line, li) => (
      <span key={li} className="block">
        {line.split(" ").map((word, wi) => (
          <span
            key={wi}
            className="reveal-word inline-block opacity-0 mr-[0.25em] last:mr-0 will-change-[filter,opacity]"
          >
            {word}
          </span>
        ))}
      </span>
    ))}
  </>
);

const Hero = () => {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const topLeftRef = useRef<HTMLDivElement | null>(null);
  const topRightRef = useRef<HTMLDivElement | null>(null);
  const bottomLeftRef = useRef<HTMLDivElement | null>(null);
  const bottomRightRef = useRef<HTMLDivElement | null>(null);
  const serviceBarRef = useRef<HTMLDivElement | null>(null);
  const kawsarRef = useRef<HTMLDivElement | null>(null);
  const kawsarBubbleRef = useRef<HTMLDivElement | null>(null);

  // Stage 2 (Travel Agency Paragraph & Features)
  const stage2Ref = useRef<HTMLDivElement | null>(null);

  // Hide the page scrollbar on the home page only.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("no-scrollbar", "home-hero-page");
    return () => {
      root.classList.remove("no-scrollbar", "home-hero-page");
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Force canvas redraw - exposed for external triggers
    const forceRedraw = () => {
      draw(currentFrame);
    };

    // Listen for booking panel open/close to redraw canvas
    const handleBookingToggle = () => {
      // Small delay to ensure panel animation completes
      setTimeout(() => {
        forceRedraw();
      }, 50);
    };

    window.addEventListener("mongzo-booking-open", handleBookingToggle);

    // ==========================================
    // INTRO: Cloudy word-by-word blur reveal
    // Top-left and lower-right titles reveal at the same time
    // ==========================================
    const introTl = gsap.timeline({ delay: 0.3 });

    if (topLeftRef.current) {
      introTl.fromTo(
        topLeftRef.current.querySelectorAll(".reveal-word"),
        { opacity: 0, filter: "blur(16px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.16,
          clearProps: "filter",
        },
        0
      );
    }

    if (topRightRef.current) {
      introTl.fromTo(
        topRightRef.current.querySelectorAll(".reveal-word"),
        { opacity: 0, filter: "blur(16px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.16,
          clearProps: "filter",
        },
        0 // both titles start together
      );
    }

    const frames: HTMLImageElement[] = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image();
      image.src = frameSrc(index);
      return image;
    });

    let currentFrame = 0;
    let isMobile = window.innerWidth < 768;
    let mobileScrollFrame = 0;

    const checkMobile = () => {
      isMobile = window.innerWidth < 768;
    };

    const draw = (index: number) => {
      const requestedFrame = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      let image = frames[requestedFrame];

      if (!image?.complete || image.naturalWidth === 0) {
        for (let distance = 1; distance < FRAME_COUNT; distance += 1) {
          const nextFrame = frames[requestedFrame + distance];
          const previousFrame = frames[requestedFrame - distance];
          if (nextFrame?.complete && nextFrame.naturalWidth > 0) {
            image = nextFrame;
            break;
          }
          if (previousFrame?.complete && previousFrame.naturalWidth > 0) {
            image = previousFrame;
            break;
          }
        }
      }

      if (!image) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imageRatio > canvasRatio) {
        drawWidth = canvasHeight * imageRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imageRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(
        image,
        Math.round(offsetX),
        Math.round(offsetY),
        Math.round(drawWidth),
        Math.round(drawHeight)
      );
    };

    const updateMobileFrame = () => {
      mobileScrollFrame = 0;
      if (!isMobile) return;

      const scrollDistance = section.offsetHeight - window.innerHeight;
      const progress =
        scrollDistance > 0
          ? Math.max(
              0,
              Math.min(
                1,
                -section.getBoundingClientRect().top / scrollDistance,
              ),
            )
          : 0;
      const frame = Math.round(progress * (FRAME_COUNT - 1));
      if (frame !== currentFrame) {
        currentFrame = frame;
        draw(frame);
      }
    };

    const handleMobileScroll = () => {
      if (!isMobile || mobileScrollFrame) return;
      mobileScrollFrame = window.requestAnimationFrame(updateMobileFrame);
    };

    const resize = () => {
      checkMobile();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      draw(currentFrame);
      if (isMobile) handleMobileScroll();
    };

    frames.forEach((image, index) => {
      image.addEventListener(
        "load",
        () => {
          const currentImage = frames[currentFrame];
          if (
            index === currentFrame ||
            !currentImage?.complete ||
            currentImage.naturalWidth === 0
          ) {
            draw(currentFrame);
          }
          if (index === 0) {
            setIsLoading(false);
          }
        },
        { once: true }
      );
    });

    if (frames[0]?.complete && frames[0].naturalWidth > 0) {
      setIsLoading(false);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleMobileScroll, { passive: true });
    window.addEventListener("touchmove", handleMobileScroll, { passive: true });
    window.addEventListener("touchend", updateMobileFrame, { passive: true });

    // Fallback: periodically check scroll position on mobile to prevent black frames
    let mobileSyncInterval: number;
    if (isMobile) {
      mobileSyncInterval = window.setInterval(() => {
        updateMobileFrame();
      }, 100);
    }

    // Also sync on scrollend (when available) to ensure final frame
    const handleScrollEnd = () => {
      if (isMobile) updateMobileFrame();
    };
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });

    const playhead = { frame: 0 };

    // MASTER TIMELINE (0 to 100% of section scroll)
    // The frame sequence and the text overlays share one ScrollTrigger, so
    // they start and progress together as soon as the user scrolls.
    // The frame tween fixes the timeline duration to 1, so every position
    // below maps directly to scroll progress (0 = top, 1 = bottom).
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });

    masterTl.to(
      playhead,
      {
        frame: FRAME_COUNT - 1,
        ease: "none",
        duration: 1,
        onUpdate: () => {
          if (isMobile) return;
          const frame = Math.round(playhead.frame);
          if (frame !== currentFrame) {
            currentFrame = frame;
            draw(frame);
          }
        },
      },
      0
    );

    // ==========================================
    // STAGE 1 (0% -> 32%): Hero elements recede into corners
    // ==========================================
    // Each hero block drifts diagonally into its own corner and fades away.
    if (topLeftRef.current) {
      masterTl.to(
        topLeftRef.current,
        {
          x: "-5vw",
          y: "-10vh",
          scale: 0.6,
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.32,
        },
        0
      );
    }

    if (topRightRef.current) {
      masterTl.to(
        topRightRef.current,
        {
          x: "5vw",
          y: "28vh",
          scale: 0.6,
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.32,
        },
        0
      );
    }

    if (bottomLeftRef.current) {
      masterTl.to(
        bottomLeftRef.current,
        {
          x: "-5vw",
          y: "6vh",
          scale: 0.6,
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.32,
        },
        0
      );
    }

    if (bottomRightRef.current) {
      masterTl.to(
        bottomRightRef.current,
        {
          x: "5vw",
          y: "6vh",
          scale: 0.6,
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.32,
        },
        0
      );
    }

    // Slide the service bar down and fade it out as the hero starts scrolling
    if (serviceBarRef.current) {
      masterTl.to(
        serviceBarRef.current,
        {
          y: 120,
          autoAlpha: 0,
          ease: "power2.in",
          duration: 0.32,
        },
        0
      );
    }

    // ==========================================
    // STAGE 2: Appears when cloud cavity & plane wing arrives (Image 2)
    // Word-by-word animated from bottom to top (staggered)
    // ==========================================
    if (stage2Ref.current) {
      const words = stage2Ref.current.querySelectorAll(".stage2-word");
      const bottomRow = stage2Ref.current.querySelector(".stage2-bottom-row");

      // Container becomes active
      masterTl.set(stage2Ref.current, { opacity: 1 }, 0.32);

      // Words emerge from bottom to top, word by word
      masterTl.fromTo(
        words,
        { y: 60, opacity: 0, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.28,
          stagger: 0.009,
          ease: "power3.out",
          clearProps: "filter",
        },
        0.32
      );

      // Bottom features row slides up slightly after words start
      if (bottomRow) {
        masterTl.fromTo(
          bottomRow,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.18, ease: "power2.out" },
          0.46
        );
      }

      // Keep fully visible during the clouds scene, then gently fade & slide out
      masterTl.to(
        stage2Ref.current,
        { y: -60, opacity: 0, duration: 0.12, ease: "power2.in" },
        0.7
      );
    }

    // ==========================================
    // STAGE 3 (0.81 -> 0.88): Burj Khalifa arrival - Kawsar peeks from behind tower
    // ==========================================
    if (kawsarRef.current) {
      masterTl.fromTo(
        kawsarRef.current,
        {
          xPercent: -84,
          rotation: 4,
          x: 32,
          scale: 0.88,
          opacity: 0,
        },
        {
          xPercent: -84,
          rotation: 4,
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.07,
          ease: "power2.out",
        },
        0.81
      );
    }

    if (kawsarBubbleRef.current) {
      masterTl.fromTo(
        kawsarBubbleRef.current,
        {
          y: 12,
          scale: 0.72,
          opacity: 0,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.06,
          ease: "back.out(1.7)",
        },
        0.85
      );
    }

    return () => {
      introTl.kill();
      masterTl.scrollTrigger?.kill();
      masterTl.kill();
      window.cancelAnimationFrame(mobileScrollFrame);
      if (mobileSyncInterval) clearInterval(mobileSyncInterval);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleMobileScroll);
      window.removeEventListener("touchmove", handleMobileScroll);
      window.removeEventListener("touchend", updateMobileFrame);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("mongzo-booking-open", handleBookingToggle);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[500vh] bg-transparent">
      {/* Sticky container that stays in viewport while scrolling the 500vh track.
          After the last frame, Home.tsx slides the Booking panel up over it. */}
      <div className="sticky top-0 z-0 h-dvh w-full overflow-hidden bg-transparent select-none">
        {/* Loader shown while first frame loads */}
        <div
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-transparent transition-opacity duration-500 pointer-events-none ${
            isLoading ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
            <div className="absolute w-6 h-6 rounded-full border-2 border-sky-400/30 border-b-sky-400 animate-spin [animation-direction:reverse]" />
          </div>
          <span className="mt-4 text-xs font-medium tracking-widest uppercase text-white/50">
            Loading
          </span>
        </div>

        {/* Background Canvas for Airplane Window Scroll Animation */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />

        {/* Ambient Vignette & Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/30" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(20,15,12,0.45)_90%)]" />

        {/* Kawsar peeking from behind Burj Khalifa when the tower arrives */}
        <div
          ref={kawsarRef}
          className="pointer-events-none absolute left-1/2 top-[30%] ml-[80px] z-[15] opacity-0 select-none will-change-transform md:top-[27%] lg:top-[26%]"
        >
          {/* Message popup on top-left of Kawsar */}
          <div
            ref={kawsarBubbleRef}
            className="absolute bottom-[96%] right-[58%] -rotate-[4deg] origin-bottom-right opacity-0 will-change-transform sm:right-[62%]"
          >
            <div className="relative rounded-2xl bg-white px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.24)] ring-1 ring-black/5 sm:px-4 sm:py-2.5">
              <p className="font-Poppins whitespace-nowrap text-xs font-bold tracking-tight text-neutral-900 sm:text-sm md:text-[15px]">
                Paisa Kidhar Haii?!
              </p>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-4 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-white shadow-[2px_2px_4px_rgba(0,0,0,0.06)]"
              />
            </div>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/kawsar_khalifa.png"
            alt="Kawsar peeking behind Burj Khalifa"
            loading="eager"
            decoding="async"
            className="block h-[30dvh] w-auto drop-shadow-[0_12px_28px_rgba(0,0,0,0.28)] md:h-[42dvh] lg:h-[46dvh]"
          />
        </div>

        {/* ================= STAGE 1: INITIAL HERO OVERLAY ================= */}
        <div className="container-page absolute inset-0 z-10 pointer-events-none flex flex-col pb-6 pt-[18vh] md:pb-8 lg:block lg:pb-0 lg:pt-0">
          {/* Top-Left Title: "book your dream flight" */}
          <div
            ref={topLeftRef}
            className="relative max-w-full origin-top-left will-change-transform md:max-w-lg lg:absolute lg:top-[19%] lg:left-16 xl:left-20 lg:max-w-xl"
          >
            <h1 className="font-Poppins text-[clamp(2.5rem,11vw,4rem)] md:text-[58px] lg:text-[70px] xl:text-[78px] font-bold text-white leading-[1.05] tracking-normal drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
              <RevealLines lines={["Book your", "dream flight"]} />
            </h1>
          </div>

          {/* Lower-Right Title: "All bookings, one place" */}
          <div
            ref={topRightRef}
            className="relative mt-4 max-w-none origin-bottom-right text-left will-change-transform md:mt-6 md:max-w-lg lg:absolute lg:mt-0 lg:top-[58%] lg:left-auto lg:right-16 lg:max-w-xl lg:text-right xl:right-20"
          >
            <h2 className="font-Poppins text-[clamp(2.5rem,11vw,4rem)] md:text-[58px] lg:text-[70px] xl:text-[78px] font-bold text-white leading-[1.05] tracking-normal drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
              <RevealLines lines={["All bookings,", "one place"]} />
            </h2>
          </div>

          {/* Bottom-Left: App download prompt */}
          <div
            ref={bottomLeftRef}
            className="relative mt-auto max-w-none origin-bottom-left pt-8 text-left will-change-transform md:max-w-[310px] lg:absolute lg:mt-0 lg:bottom-12 lg:left-16 lg:pt-0 xl:left-20"
          >
            <h3 className="font-Poppins text-sm md:text-[18px] lg:text-[20px] font-semibold text-white leading-[1.3] tracking-normal mb-2 md:mb-3">
              Get the Mongzo app
              <span className="hidden md:block">for a better experience</span>
            </h3>
            <div className="w-6 md:w-8 h-[1px] bg-white/50 mb-2 md:mb-3" />
            <p className="font-Poppins text-white/80 text-xs md:text-[13px] leading-[1.5] md:leading-[1.6] font-normal mb-3 md:mb-4">
              Book flights, hotels, cars and more — faster and easier, right from
              your phone.
            </p>

            <div className="pointer-events-auto flex flex-col gap-2">
              <button
                type="button"
                aria-label="Get it on Google Play"
                className="group flex w-full max-w-[240px] items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <GooglePlayIcon className="h-7 w-7 shrink-0" />
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-[9px] uppercase tracking-wider text-white/60">
                    Get it on
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Google Play
                  </span>
                </span>
              </button>

              <button
                type="button"
                aria-label="Download on the App Store"
                className="group flex w-full max-w-[240px] items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <AppStoreIcon className="h-7 w-7 shrink-0" />
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-[9px] uppercase tracking-wider text-white/60">
                    Download on the
                  </span>
                  <span className="text-xs font-semibold text-white">
                    App Store
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Bottom-Right: Scroll Down */}
          <div
            ref={bottomRightRef}
            className="relative mt-6 flex flex-col items-end text-right origin-bottom-right will-change-transform lg:absolute lg:mt-0 lg:bottom-12 lg:right-16 xl:right-20"
          >
            <div className="flex items-center gap-2 text-xs md:text-sm tracking-[0.12em] md:tracking-[0.16em] text-white/90 uppercase font-Poppins font-medium lg:hidden">
              <span className="text-sm md:text-base animate-bounce">↓</span>
              <span>Scroll Down</span>
            </div>
            <div className="hidden lg:flex flex-wrap items-center justify-end gap-x-2 gap-y-1 md:gap-4 text-[9px] md:text-xs tracking-[0.08em] md:tracking-[0.15em] text-white/90 uppercase font-Poppins font-medium">
              <div className="flex items-center gap-1.5 opacity-90">
                <span className="text-[11px] animate-bounce">↓</span>
                <span>Scroll Down</span>
              </div>
              <span className="opacity-30">|</span>
              <span className="text-white/70">To Start The Journey</span>
            </div>
            <div className="hidden lg:block w-56 sm:w-72 md:w-80 h-[1px] bg-white/25 mt-2.5" />
          </div>
        </div>

        {/* ================= STAGE 2: CLOUDS & TRAVEL AGENCY STATEMENT ================= */}
        <div
          ref={stage2Ref}
          className="container-page absolute inset-0 z-20 flex flex-col justify-between pt-16 pb-6 md:pt-20 md:pb-8 opacity-0 pointer-events-none select-none"
        >
          {/* Main Large Statement */}
          <div className="max-w-[1100px] mt-[80px] md:mt-[100px]">
            <h2 className="font-Poppins text-2xl sm:text-3xl md:text-[2.6rem] lg:text-[3.2rem] xl:text-[3.6rem] font-medium text-white leading-[1.3] md:leading-[1.35] tracking-normal drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
              {"Mongzo is a bespoke luxury travel agency. From private escapes to seamless flights and hotels, we craft every journey with care, comfort and style."
                .split(" ")
                .map((w, wi) => (
                  <span
                    key={wi}
                    className="stage2-word inline-block mr-[0.25em] last:mr-0 opacity-0 translate-y-6 will-change-transform"
                  >
                    {w}
                  </span>
                ))}
            </h2>
          </div>

          {/* Bottom Features Row matching 2nd image */}
          <div className="stage2-bottom-row grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/20 opacity-0 font-Poppins">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white text-xs">
                🌐
              </div>
              <div>
                <p className="font-Poppins text-[11px] sm:text-xs font-semibold text-white tracking-wide">
                  Mongzo Travel
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/70">
                  Global Curated Journeys
                </p>
              </div>
            </div>

            <div>
              <p className="font-Poppins text-[11px] sm:text-xs font-semibold text-white tracking-wide mb-1">
                Direct Access To World
              </p>
              <p className="text-[10px] sm:text-[11px] text-white/70 leading-relaxed font-normal">
                Exclusive villas, private aircraft & round-the-clock concierge.
              </p>
            </div>

            <div>
              <p className="font-Poppins text-[11px] sm:text-xs font-semibold text-white tracking-wide mb-1">
                Your Freedom to Enjoy Life
              </p>
              <p className="text-[10px] sm:text-[11px] text-white/70 leading-relaxed font-normal">
                Bespoke itineraries crafted around your passions and pace.
              </p>
            </div>
          </div>
        </div>

        {/* Service slider - bottom of hero, large screens only, nothing selected */}
        <div
          ref={serviceBarRef}
          className="pointer-events-none absolute inset-x-0 bottom-12 z-30 hidden justify-center lg:flex"
        >
          <div className="pointer-events-auto inline-flex items-center shrink-0 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/25 shadow-inner">
            {HERO_TABS.map((tab) => {
              const Icon = tab.icon;
              const isHovered = hoveredTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("mongzo-open-booking", {
                        detail: { tab: tab.id },
                      }),
                    )
                  }
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  className={`relative z-10 flex items-center gap-2 px-3.5 xl:px-6 py-2.5 rounded-full text-xs xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 select-none ${
                    isHovered
                      ? "bg-[#00A6FB] text-white font-bold backdrop-blur-md ring-1 ring-white/40 shadow-lg shadow-black/10"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`text-base xl:text-lg transition-transform duration-200 ${
                      isHovered ? "scale-110 text-white" : "text-white/80"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;