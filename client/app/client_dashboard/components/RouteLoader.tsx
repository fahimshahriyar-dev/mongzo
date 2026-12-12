"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function RouteLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);

  // Clear loading state whenever the route finishes changing
  useEffect(() => {
    setNavigating(false);
  }, [pathname, searchParams]);

  // Show instant feedback when clicking any internal link
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest("a") : null;
      if (!target) return;
      const href = target.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        target.getAttribute("target") === "_blank"
      ) {
        return;
      }
      const nextUrl = new URL(href, window.location.origin);
      if (
        nextUrl.origin === window.location.origin &&
        (nextUrl.pathname !== window.location.pathname ||
          nextUrl.search !== window.location.search)
      ) {
        setNavigating(true);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  if (!navigating) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-1 overflow-hidden bg-blue-100/40">
      <div className="h-full w-1/2 animate-[pulse_0.9s_ease-in-out_infinite] rounded-r-full bg-gradient-to-r from-sky-400 via-blue-600 to-sky-400" />
    </div>
  );
}
