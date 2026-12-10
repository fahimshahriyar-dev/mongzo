"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  HiOutlineArrowsRightLeft,
  HiOutlineBars3,
  HiOutlineCog6Tooth,
  HiOutlineQuestionMarkCircle,
} from "react-icons/hi2";

export type HostTab = "today" | "calendar" | "listings" | "messages";

export const HOST_TABS: { id: HostTab; label: string; href: string }[] = [
  { id: "today", label: "Today", href: "/hosting/today" },
  { id: "calendar", label: "Calendar", href: "/hosting/calendar" },
  { id: "listings", label: "Listings", href: "/hosting/listings" },
  { id: "messages", label: "Messages", href: "/hosting/messages" },
];

function getUserInitial(user: string | { name?: string; email?: string } | null | undefined) {
  if (typeof user === "string") {
    return user.trim() ? user.trim()[0].toUpperCase() : "U";
  }
  const name = user?.name ?? user?.email;
  return typeof name === "string" && name.trim()
    ? name.trim()[0].toUpperCase()
    : "U";
}

const menuItemClass =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none";

export default function HostNavbar() {
  const pathname = usePathname();
  const { user } = useSelector((state: { auth: { user: unknown } }) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const active =
    HOST_TABS.find((tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`))
      ?.id ?? "today";

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="container-page relative flex h-16 items-center justify-between gap-4 md:h-[72px] lg:h-20">
        <Link href="/hosting/today" aria-label="Mongzo hosting" className="shrink-0">
          <Image
            src="/assets/images/mongzo_logo_black.png"
            alt="Mongzo"
            width={2172}
            height={724}
            priority
            className="h-[26px] w-auto sm:h-[30px]"
          />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {HOST_TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`relative py-1 text-[15px] transition-colors ${
                  isActive
                    ? "font-semibold text-neutral-950"
                    : "font-medium text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute -bottom-[3px] left-0 right-0 h-[2px] rounded-full bg-neutral-900" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-full px-2 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 sm:flex sm:px-3 sm:text-sm"
          >
            <HiOutlineArrowsRightLeft className="text-base" />
            <span className="whitespace-nowrap">Switch to traveling</span>
          </Link>

          <button
            type="button"
            aria-label="Open host profile menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700 ring-1 ring-black/5 transition-colors hover:bg-rose-200"
          >
            {getUserInitial(
              user as string | { name?: string; email?: string } | null | undefined,
            )}
          </button>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Open host menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-black/5 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
            >
              <HiOutlineBars3 size={22} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_16px_48px_rgba(0,0,0,0.16)]">
                <Link href="/" onClick={() => setMenuOpen(false)} className={menuItemClass}>
                  <HiOutlineArrowsRightLeft className="shrink-0 text-[18px] text-neutral-700" />
                  <span>Switch to traveling</span>
                </Link>
                <button type="button" onClick={() => setMenuOpen(false)} className={menuItemClass}>
                  <HiOutlineCog6Tooth className="shrink-0 text-[18px] text-neutral-700" />
                  <span>Account settings</span>
                </button>
                <button type="button" onClick={() => setMenuOpen(false)} className={menuItemClass}>
                  <HiOutlineQuestionMarkCircle className="shrink-0 text-[18px] text-neutral-700" />
                  <span>Help Center</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="container-page no-scrollbar flex gap-7 overflow-x-auto border-t border-neutral-100 py-2.5">
          {HOST_TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`relative shrink-0 py-1 text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-neutral-950"
                    : "font-medium text-neutral-500"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute -bottom-[3px] left-0 right-0 h-[2px] rounded-full bg-neutral-900" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
