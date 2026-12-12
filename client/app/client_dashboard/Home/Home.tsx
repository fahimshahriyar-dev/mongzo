"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Hero from "./Hero";
import IntroSplash from "./IntroSplash";
import Booking from "./Booking";
import Footer from "../components/Footer";

const SLIDE_DURATION = 1.8;
const SLIDE_EASE = "power3.inOut";
const NAVBAR_HEIGHT = 80;

const Home = ({ openOnMount = false }: { openOnMount?: boolean }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const navCoveredRef = useRef(false);

  useEffect(() => {
    let touchStartY = 0;
    let touchStartPanelTop = 0;

    // Start with the booking panel open (e.g. the /booking route) or restore
    // it if the home page was reloaded while it was open.
    let shouldStartOpen = openOnMount;
    try {
      if (sessionStorage.getItem("mongzo-booking-open") === "true") {
        shouldStartOpen = true;
      }
      if (shouldStartOpen) {
        sessionStorage.setItem("mongzo-booking-open", "true");
      }
    } catch {}

    if (shouldStartOpen) {
      if (panelRef.current) gsap.set(panelRef.current, { y: "-100%" });
      isOpenRef.current = true;
      navCoveredRef.current = true;
      document.documentElement.style.overflow = "hidden";
      window.dispatchEvent(
        new CustomEvent("mongzo-booking-open", { detail: { open: true } }),
      );
    }

    // Hero is finished when the page can't scroll any further
    const isHeroAtEnd = () =>
      window.scrollY >=
      document.documentElement.scrollHeight - window.innerHeight - 5;

    const panelAtTop = () => (panelRef.current?.scrollTop ?? 0) <= 0;
    const pageAtTop = () =>
      Math.max(
        window.scrollY,
        document.documentElement.scrollTop,
        document.body.scrollTop,
      ) <= 0;
    const canScrollUpFromTarget = (target: EventTarget | null) => {
      let element = target instanceof HTMLElement ? target : null;
      while (element) {
        const style = window.getComputedStyle(element);
        const isVerticallyScrollable =
          /auto|scroll/.test(style.overflowY) &&
          element.scrollHeight > element.clientHeight;
        if (isVerticallyScrollable && element.scrollTop > 0) return true;
        if (element === panelRef.current) break;
        element = element.parentElement;
      }
      return false;
    };

    const slideTo = (open: boolean) => {
      const panel = panelRef.current;
      if (!panel || isAnimatingRef.current || isOpenRef.current === open)
        return;

      isAnimatingRef.current = true;
      if (open) panel.scrollTop = 0;
      try {
        sessionStorage.setItem("mongzo-booking-open", String(open));
      } catch {}

      gsap.to(panel, {
        y: open ? "-100%" : "0%",
        duration: SLIDE_DURATION,
        ease: SLIDE_EASE,
        onUpdate: () => {
          // Switch the navbar the instant the booking panel reaches it,
          // and back again once the panel has slid below it.
          const covered = panel.getBoundingClientRect().top <= NAVBAR_HEIGHT;
          if (covered !== navCoveredRef.current) {
            navCoveredRef.current = covered;
            window.dispatchEvent(
              new CustomEvent("mongzo-booking-open", {
                detail: { open: covered },
              }),
            );
          }
        },
        onComplete: () => {
          isAnimatingRef.current = false;
          isOpenRef.current = open;
          if (open) {
            document.documentElement.style.overflow = "hidden";
          } else {
            document.documentElement.style.overflow = "";
          }
        },
      });
    };

    const handleOpenBooking = (e?: any) => {
      slideTo(true);
      if (e?.detail?.tab) {
        window.dispatchEvent(
          new CustomEvent("mongzo-set-booking-tab", {
            detail: { tab: e.detail.tab },
          }),
        );
      }
    };

    const handleCloseBooking = () => {
      slideTo(false);
    };

    window.addEventListener("mongzo-open-booking", handleOpenBooking);
    window.addEventListener("mongzo-close-booking", handleCloseBooking);

    const handleWheel = (e: WheelEvent) => {
      // Block everything while the slide is running
      if (isAnimatingRef.current) {
        e.preventDefault();
        return;
      }

      if (!isOpenRef.current) {
        // Hero -> Booking
        if (e.deltaY > 15 && isHeroAtEnd()) {
          e.preventDefault();
          slideTo(true);
        }
      } else {
        // Booking -> Hero (only when Booking is scrolled to its top)
        if (e.deltaY < -15 && panelAtTop()) {
          e.preventDefault();
          slideTo(false);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchStartPanelTop = panelRef.current?.scrollTop ?? 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch || touch.clientY <= touchStartY) return;
      const atTop = isOpenRef.current ? panelAtTop() : pageAtTop();
      if (atTop && !canScrollUpFromTarget(e.target)) e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current) return;
      const diffY = touchStartY - e.changedTouches[0].clientY;

      if (!isOpenRef.current) {
        if (diffY > 50 && isHeroAtEnd()) slideTo(true);
      } else {
        // only if the swipe STARTED at the top, so normal scrolling up
        // inside Booking doesn't accidentally close it
        if (diffY < -50 && touchStartPanelTop <= 0 && panelAtTop())
          slideTo(false);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("mongzo-open-booking", handleOpenBooking);
      window.removeEventListener("mongzo-close-booking", handleCloseBooking);
    };
  }, [openOnMount]);

  return (
    <>
      <IntroSplash />
      <Hero />

      {/* Booking + Footer slide-up panel.
          Sits just below the viewport (top-full) and GSAP moves it to top-0. */}
      <div
        ref={panelRef}
        id="booking-section"
        className="fixed top-full left-0 z-40 h-screen w-full overflow-y-auto overflow-x-hidden overscroll-y-none bg-white no-scrollbar"
        style={{
          transform: openOnMount
            ? "translate3d(0px, -100%, 0px)"
            : "translate3d(0px, 0px, 0px)",
        }}
      >
        <Booking embedded />
        <Footer />
      </div>
    </>
  );
};

export default Home;
