"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  HiOutlineBars3BottomRight,
  HiOutlineChevronDown,
  HiOutlineHeart,
  HiOutlineBriefcase,
  HiOutlineChatBubbleOvalLeftEllipsis,
  HiOutlineUser,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiOutlineGlobeAlt,
  HiOutlineQuestionMarkCircle,
  HiOutlineInformationCircle,
  HiOutlineMap,
} from "react-icons/hi2";
import CurrencyModal, { CurrencyItem } from "./CurrencyModal";
import {
  BOOKING_SERVICE_TABS,
  MobileServiceDropdown,
  type BookingServiceType,
} from "./NavServiceBar";
import toast from "react-hot-toast";
import { useSignOutMutation } from "@/redux/features/auth/authApi";

const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Transport",
    children: [
      { label: "Hotels", href: "/hotels" },
      { label: "Flights", href: "/flights" },
      { label: "Cars", href: "/cars" },
      { label: "E-Sim", href: "/esim" },
      {
        label: "Travel Insurance",
        href: "/travelInsurance",
      },
    ],
  },
  { label: "Travel Guides", href: "/travel-guides" },
];

function HostIllustration() {
  return (
    <svg
      width="40"
      height="48"
      viewBox="0 0 40 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M14.4 20 8.6 12.4"
        stroke="#E8B08C"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="7.2" cy="10.4" r="2.4" fill="#E8B08C" />
      <circle cx="20" cy="11" r="5" fill="#E8B08C" />
      <path
        d="M14.8 10.8c0-3 2.3-5.3 5.2-5.3s5.2 2.1 5.2 5c-1.5-1-3.1-1.4-5.2-1.4-2.1 0-3.7.5-5.2 1.7Z"
        fill="#2F2A26"
      />
      <path
        d="M26.4 20.6 28.4 28.4"
        stroke="#E8B08C"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M14 18.6c1.6-1.8 3.6-2.7 6-2.7s4.4.9 6 2.7c1.1 1.4 1.6 3.7 1.7 6.4H12.3c.1-2.7.6-5 1.7-6.4Z"
        fill="#D9453D"
      />
      <path d="M15.3 25h3.7l-.5 15.5h-3.7L15.3 25Z" fill="#5B6472" />
      <path d="M20.9 25h3.7l1.5 15.5h-3.7L20.9 25Z" fill="#5B6472" />
      <rect x="14.2" y="40" width="4.7" height="2.8" rx="1.3" fill="#2B2B2B" />
      <rect x="21.9" y="40" width="4.7" height="2.8" rx="1.3" fill="#2B2B2B" />
    </svg>
  );
}

const accountMenuItemClass =
  "flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:bg-neutral-100";
const accountMenuIconClass = "shrink-0 text-[19px] text-neutral-700";

const mobileAccountNavLinks = [
  { label: "About", href: "/about", icon: HiOutlineInformationCircle },
  { label: "Travel Guides", href: "/travel-guides", icon: HiOutlineMap },
];

type AccountUser = string | { name?: string; email?: string } | null | undefined;

function getUserInitial(user: AccountUser) {
  if (typeof user === "string") {
    return user.trim() ? user.trim()[0].toUpperCase() : "U";
  }
  const name = user?.name ?? user?.email;
  return typeof name === "string" && name.trim()
    ? name.trim()[0].toUpperCase()
    : "U";
}

interface AccountMenuProps {
  user: AccountUser;
  onClose: () => void;
  onOpenCurrency: () => void;
  onSignOut: () => void;
  mobile?: boolean;
}

function AccountMenu({
  user,
  onClose,
  onOpenCurrency,
  onSignOut,
  mobile = false,
}: AccountMenuProps) {
  const router = useRouter();

  return (
    <div
      className={`absolute right-0 top-full z-50 mt-3 w-[280px] rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_16px_48px_rgba(0,0,0,0.16)] ${
        mobile
          ? "max-h-[calc(100dvh-6rem)] overflow-y-auto"
          : "overflow-hidden"
      }`}
    >
      {mobile && (
        <>
          <div className="flex flex-col">
            {mobileAccountNavLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={accountMenuItemClass}
                >
                  <Icon className={accountMenuIconClass} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="my-2 border-t border-neutral-200" />
        </>
      )}

      {user && (
        <>
          <div className="flex flex-col">
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineHeart className={accountMenuIconClass} />
              <span>Wishlists</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineBriefcase className={accountMenuIconClass} />
              <span>Trips</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineChatBubbleOvalLeftEllipsis
                className={accountMenuIconClass}
              />
              <span>Messages</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineUser className={accountMenuIconClass} />
              <span>Profile</span>
            </button>
          </div>

          <div className="my-2 border-t border-neutral-200" />

          <div className="flex flex-col">
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineBell className={accountMenuIconClass} />
              <span>Notifications</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineCog6Tooth className={accountMenuIconClass} />
              <span>Account settings</span>
            </button>
            <button
              type="button"
              onClick={onOpenCurrency}
              className={accountMenuItemClass}
            >
              <HiOutlineGlobeAlt className={accountMenuIconClass} />
              <span>Languages &amp; currency</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineQuestionMarkCircle className={accountMenuIconClass} />
              <span>Help Center</span>
            </button>
          </div>

          <div className="my-2 border-t border-neutral-200" />
        </>
      )}

      {!user && (
        <>
          <div className="flex flex-col">
            <button
              type="button"
              onClick={onOpenCurrency}
              className={accountMenuItemClass}
            >
              <HiOutlineGlobeAlt className={accountMenuIconClass} />
              <span>Languages &amp; currency</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={accountMenuItemClass}
            >
              <HiOutlineQuestionMarkCircle className={accountMenuIconClass} />
              <span>Help Center</span>
            </button>
          </div>

          <div className="my-2 border-t border-neutral-200" />
        </>
      )}

      <div className="flex flex-col">
        <button
          type="button"
          onClick={() => {
            onClose();
            if (user) {
              router.replace("/hosting");
            } else {
              router.push("/signup");
            }
          }}
          className="flex w-full items-start gap-4 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none"
        >
          <div className="flex-1">
            <p className="text-[15px] font-semibold text-neutral-900">
              Become a host
            </p>
            <p className="mt-0.5 text-xs leading-snug text-neutral-500">
              It&apos;s easy to start hosting and earn extra income.
            </p>
          </div>
          <HostIllustration />
        </button>
        <button
          type="button"
          onClick={onClose}
          className={accountMenuItemClass}
        >
          <span>Refer a Host</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className={accountMenuItemClass}
        >
          <span>Find a co-host</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className={accountMenuItemClass}
        >
          <span>Gift cards</span>
        </button>
      </div>

      <div className="my-2 border-t border-neutral-200" />

      {user ? (
        <button
          type="button"
          onClick={() => {
            onClose();
            onSignOut();
          }}
          className={accountMenuItemClass}
        >
          <span>Log out</span>
        </button>
      ) : (
        <Link
          href="/signin"
          onClick={onClose}
          className={accountMenuItemClass}
        >
          <span>Log in or sign up</span>
        </Link>
      )}
    </div>
  );
}

const Navbar = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isBookingRoute = pathname === "/booking";
  const [bookingTab, setBookingTab] = useState<BookingServiceType | null>(null);
  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const isTransportActive =
    navLinks[1].children?.some((child) => isRouteActive(child.href)) ||
    pathname === "/booking";
  const routeServiceId: BookingServiceType | null =
    pathname.startsWith("/hotels")
      ? "hotels"
      : pathname.startsWith("/flights")
        ? "flights"
        : pathname.startsWith("/cars")
          ? "cars"
          : pathname.startsWith("/esim")
            ? "esim"
            : pathname.toLowerCase().startsWith("/travelinsurance")
              ? "insurance"
              : null;
  const activeServiceId =
    routeServiceId ??
    (pathname === "/booking" || isHomePage ? bookingTab ?? "hotels" : null);
  const activeService = BOOKING_SERVICE_TABS.find(
    (service) => service.id === activeServiceId,
  );
  const { user } = useSelector((state: any) => state.auth);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [signOut, { isSuccess }] = useSignOutMutation();
  const router = useRouter();

  // Currency modal state
  const [openCurrencyModal, setOpenCurrencyModal] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyItem>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("mongzo_currency");
        if (saved) return JSON.parse(saved);
      } catch (err) {}
    }
    return {
      name: "United States dollar",
      code: "USD",
      symbol: "$",
      country: "United States",
    };
  });

  const handleCurrencySelect = (cur: CurrencyItem) => {
    setSelectedCurrency(cur);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("mongzo_currency", JSON.stringify(cur));
        window.dispatchEvent(new CustomEvent("mongzo-currency-change", { detail: cur }));
      } catch (err) {}
    }
  };

  useEffect(() => {
    const handleGlobalCurrencyChange = (e: any) => {
      if (e.detail) {
        setSelectedCurrency(e.detail);
      }
    };
    window.addEventListener("mongzo-currency-change", handleGlobalCurrencyChange);
    return () => {
      window.removeEventListener("mongzo-currency-change", handleGlobalCurrencyChange);
    };
  }, []);

  // Tracks whether the home Booking panel is open so the brand can close it.
  const [bookingOpen, setBookingOpen] = useState(isBookingRoute);
  const transparentNav = (isHomePage || isBookingRoute) && !bookingOpen;

  useEffect(() => {
    setOpenDesktopMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!openDesktopMenu) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !desktopMenuRef.current?.contains(target) &&
        !mobileMenuRef.current?.contains(target)
      ) {
        setOpenDesktopMenu(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDesktopMenu(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDesktopMenu]);

  useEffect(() => {
    const updateBookingTab = () => {
      const requestedTab = new URLSearchParams(window.location.search).get("tab");
      const validTab = BOOKING_SERVICE_TABS.find(
        (service) => service.id === requestedTab,
      );
      setBookingTab(pathname === "/booking" ? validTab?.id ?? null : null);
    };
    const handleBookingTabChange = (event: Event) => {
      const tab = (event as CustomEvent<{ tab?: BookingServiceType }>).detail?.tab;
      setBookingTab(
        BOOKING_SERVICE_TABS.some((service) => service.id === tab)
          ? tab ?? null
          : null,
      );
    };
    updateBookingTab();
    window.addEventListener("popstate", updateBookingTab);
    window.addEventListener("mongzo-set-booking-tab", handleBookingTabChange);
    return () => {
      window.removeEventListener("popstate", updateBookingTab);
      window.removeEventListener("mongzo-set-booking-tab", handleBookingTabChange);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHomePage && !isBookingRoute) return;
    const handleBookingState = (e: any) => {
      const isOpen = Boolean(e.detail?.open);
      setBookingOpen(isOpen);
      if (isOpen) {
        try {
          const tab = BOOKING_SERVICE_TABS.find(
            (service) => service.id === sessionStorage.getItem("mongzo-booking-tab"),
          );
          if (tab) setBookingTab(tab.id);
        } catch {}
      }
    };
    window.addEventListener("mongzo-booking-open", handleBookingState);
    return () => {
      window.removeEventListener("mongzo-booking-open", handleBookingState);
    };
  }, [isHomePage, isBookingRoute]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Logged out successfully!");
      router.push("/");
    }
  }, [isSuccess, router]);

  const handleSignOut = () => {
    signOut();
  };

  const handleServiceSelect = (tabId: BookingServiceType) => {
    try {
      sessionStorage.setItem("mongzo-booking-tab", tabId);
    } catch {}
    window.dispatchEvent(
      new CustomEvent("mongzo-set-booking-tab", { detail: { tab: tabId } }),
    );
    if (isHomePage && bookingOpen) return;
    router.push(`/booking?tab=${tabId}`);
  };

  const desktopLinkClass = (active: boolean) =>
    `text-sm lg:text-base tracking-wide font-medium transition-colors ${
      transparentNav
        ? active
          ? "text-white font-semibold underline decoration-2 underline-offset-8"
          : "text-white/90 hover:text-white"
        : active
        ? "text-[#00a6fb] font-semibold"
        : "text-neutral-700 hover:text-neutral-950"
    }`;

  const childLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-sm lg:text-base transition-colors ${
      active
        ? "text-[#00a6fb] font-semibold bg-blue-50"
        : "text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 ${
          transparentNav
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md border-b border-neutral-200/90 shadow-sm"
        }`}
      >
        <div className="container-page h-16 md:h-[72px] lg:h-20 flex items-center justify-between py-2 md:py-3 lg:py-4">
          {/* Left Navigation Links & Brand */}
          <div className="flex items-center gap-8 lg:gap-12">
            <Link
              href="/"
              onClick={(e) => {
                if (isHomePage && bookingOpen) {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent("mongzo-close-booking"));
                }
              }}
              aria-label="Mongzo home"
            >
              <Image
                src={
                  transparentNav
                    ? "/assets/images/mongzo_logo_white.png"
                    : "/assets/images/mongzo_logo_black.png"
                }
                alt="Mongzo"
                width={2172}
                height={724}
                priority
                className="h-[30px] sm:h-[34px] w-auto"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-7 xl:gap-10 pt-2.5">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative group">
                    <button
                      className={`flex items-center gap-1 ${desktopLinkClass(
                        isTransportActive
                      )}`}
                    >
                      {link.label}
                      <HiOutlineChevronDown
                        size={14}
                        className="transition-transform duration-200 group-hover:rotate-180"
                      />
                    </button>
                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
                      <div
                        className="min-w-[170px] rounded-xl p-2 shadow-xl flex flex-col border bg-white border-neutral-200"
                      >
                        {link.children.map((child: any) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={(e) => {
                              if (child.tab && isHomePage) {
                                e.preventDefault();
                                window.dispatchEvent(
                                  new CustomEvent("mongzo-open-booking", {
                                    detail: { tab: child.tab },
                                  })
                                );
                              }
                            }}
                            className={childLinkClass(isRouteActive(child.href))}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={desktopLinkClass(isRouteActive(link.href))}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Right Auth & Account Menu (lg+) */}
          <div
            ref={desktopMenuRef}
            className="relative hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => router.replace("/hosting")}
                  className={`text-sm font-semibold tracking-wide transition-colors ${
                    transparentNav
                      ? "text-white hover:text-white/80"
                      : "text-neutral-800 hover:text-neutral-950"
                  }`}
                >
                  Switch to hosting
                </button>
                <button
                  type="button"
                  onClick={() => setOpenDesktopMenu((prev) => !prev)}
                  aria-label="Open profile menu"
                  aria-expanded={openDesktopMenu}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700 ring-1 ring-black/5 transition-colors hover:bg-rose-200"
                >
                  {getUserInitial(user)}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signin"
                  className={`text-sm font-semibold tracking-wide transition-colors ${
                    transparentNav
                      ? "text-white/90 hover:text-white"
                      : "text-neutral-700 hover:text-neutral-950"
                  }`}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition-colors hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setOpenDesktopMenu((prev) => !prev)}
              aria-label="Toggle account menu"
              aria-expanded={openDesktopMenu}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                transparentNav
                  ? "bg-white/90 text-neutral-800 ring-1 ring-black/5 hover:bg-white"
                  : "bg-neutral-100 text-neutral-700 ring-1 ring-black/5 hover:bg-neutral-200"
              }`}
            >
              <HiOutlineBars3BottomRight size={22} />
            </button>

            {openDesktopMenu && (
              <AccountMenu
                user={user}
                onClose={() => setOpenDesktopMenu(false)}
                onOpenCurrency={() => {
                  setOpenDesktopMenu(false);
                  setOpenCurrencyModal(true);
                }}
                onSignOut={handleSignOut}
              />
            )}
          </div>

          <div ref={mobileMenuRef} className="lg:hidden flex items-center gap-1.5">
            {activeService && (
              <MobileServiceDropdown
                active={activeService.id}
                onSelect={handleServiceSelect}
                variant={transparentNav ? "dark" : "light"}
                className="relative"
              />
            )}

            {/* Mobile Hamburger Button */}
            <button
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                transparentNav
                  ? "bg-white/90 text-neutral-800 ring-1 ring-black/5 hover:bg-white"
                  : "bg-neutral-100 text-neutral-700 ring-1 ring-black/5 hover:bg-neutral-200"
              }`}
              onClick={() => setOpenDesktopMenu((prev) => !prev)}
              aria-label="Toggle account menu"
              aria-expanded={openDesktopMenu}
            >
              <HiOutlineBars3BottomRight size={22} />
            </button>

            {openDesktopMenu && (
              <AccountMenu
                mobile
                user={user}
                onClose={() => setOpenDesktopMenu(false)}
                onOpenCurrency={() => {
                  setOpenDesktopMenu(false);
                  setOpenCurrencyModal(true);
                }}
                onSignOut={handleSignOut}
              />
            )}
          </div>
        </div>

      </header>

      <CurrencyModal
        open={openCurrencyModal}
        onClose={() => setOpenCurrencyModal(false)}
        selected={selectedCurrency}
        onSelect={handleCurrencySelect}
      />
    </>
  );
};

export default Navbar;
