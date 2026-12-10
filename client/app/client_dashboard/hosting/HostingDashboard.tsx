"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import type { IconType } from "react-icons";
import {
  HiOutlineBell,
  HiOutlineChatBubbleLeftRight,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineHome,
  HiOutlineListBullet,
  HiOutlinePlus,
} from "react-icons/hi2";
import { GiAirBalloon } from "react-icons/gi";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function EmptyIllustration({ Icon }: { Icon: IconType }) {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-blue-50">
      <span className="absolute -left-1 top-3 h-3 w-3 rounded-full bg-blue-200" />
      <span className="absolute -right-1 bottom-4 h-2 w-2 rounded-full bg-blue-300" />
      <span className="absolute right-2 top-1 h-1.5 w-1.5 rounded-full bg-blue-200" />
      <Icon className="text-[54px] text-[#00A6FB]" />
    </div>
  );
}

function BookIllustration() {
  return (
    <svg
      viewBox="0 0 240 180"
      className="h-44 w-64 md:h-52 md:w-72"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hostBookPage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ececec" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="154" rx="78" ry="12" fill="#000000" opacity="0.07" />
      <path d="M28 128 L118 108 L118 52 L28 72 Z" fill="#C8A26B" />
      <path d="M122 108 L212 128 L212 72 L122 52 Z" fill="#C8A26B" />
      <path
        d="M34 120 L114 103 L114 58 L34 74 Z"
        fill="url(#hostBookPage)"
        stroke="#d8d8d8"
        strokeWidth="1"
      />
      <path
        d="M126 103 L206 120 L206 74 L126 58 Z"
        fill="url(#hostBookPage)"
        stroke="#d8d8d8"
        strokeWidth="1"
      />
      <path d="M114 58 L118 52" stroke="#b98e56" strokeWidth="2" />
      <path d="M126 58 L122 52" stroke="#b98e56" strokeWidth="2" />
      <path d="M44 90 L104 77" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 98 L104 85" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 106 L90 95" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M136 77 L196 90" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M136 85 L196 98" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M136 93 L182 104" stroke="#e6e6e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M108 104 L108 148 L116 139 L124 148 L124 104 Z" fill="#E0416A" />
      <path d="M108 104 L124 104" stroke="#c62f57" strokeWidth="1" />
    </svg>
  );
}

function ListingCardsIllustration() {
  return (
    <div className="flex items-center justify-center">
      <div className="flex h-20 w-20 -rotate-12 items-center justify-center rounded-2xl bg-white shadow-[0_12px_28px_rgba(0,0,0,0.12)] md:h-24 md:w-24">
        <HiOutlineHome className="text-[38px] text-neutral-700" />
      </div>
      <div className="-mx-2 -mt-5 flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-[0_16px_34px_rgba(0,0,0,0.14)] md:h-28 md:w-28">
        <GiAirBalloon className="text-[46px] text-red-500" />
      </div>
      <div className="flex h-20 w-20 rotate-12 items-center justify-center rounded-2xl bg-white shadow-[0_12px_28px_rgba(0,0,0,0.12)] md:h-24 md:w-24">
        <HiOutlineBell className="text-[38px] text-neutral-700" />
      </div>
    </div>
  );
}

export function TodayView() {
  const [mode, setMode] = useState<"today" | "upcoming">("today");

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pb-16 pt-7 sm:px-6 md:px-8 md:pt-8">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2">
          {(["today", "upcoming"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold capitalize transition-colors sm:px-5 ${
                mode === option
                  ? "bg-neutral-800 text-white shadow-sm"
                  : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-h-[calc(100dvh-260px)] flex-col items-center justify-center px-2 text-center sm:px-4">
        <BookIllustration />
        <h1 className="mt-8 text-[26px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[28px] md:text-[32px]">
          You don&apos;t have
          <br />
          any reservations
        </h1>
      </div>
    </div>
  );
}

export function CalendarView() {
  const [cursor, setCursor] = useState<Date | null>(null);

  useEffect(() => {
    setCursor(new Date());
  }, []);

  const navigateMonth = (offset: number) => {
    setCursor((prev) => {
      const base = prev ?? new Date();
      return new Date(base.getFullYear(), base.getMonth() + offset, 1);
    });
  };

  const goToToday = () => setCursor(new Date());

  let cells: (number | null)[] = [];
  let monthLabel = "";
  if (cursor) {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const filled: (number | null)[] = [
      ...Array.from({ length: firstDay }, () => null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ];
    const trailing = (7 - (filled.length % 7)) % 7;
    cells = [...filled, ...Array.from({ length: trailing }, () => null)];
    monthLabel = cursor.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
  }

  const today = new Date();

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:py-12">
      <div>
        <h1 className="text-[26px] font-semibold tracking-tight text-neutral-950 sm:text-[28px] md:text-[32px]">
          Calendar
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Manage your availability and nightly prices.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateMonth(-1)}
                aria-label="Previous month"
                className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                <HiOutlineChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => navigateMonth(1)}
                aria-label="Next month"
                className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                <HiOutlineChevronRight />
              </button>
              <span className="ml-1 whitespace-nowrap text-base font-semibold text-neutral-900 md:text-lg">
                {monthLabel || " "}
              </span>
            </div>
            <button
              type="button"
              onClick={goToToday}
              className="rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
            >
              Today
            </button>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-1">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="pb-2 text-center text-[11px] font-semibold uppercase tracking-wide text-neutral-500 sm:text-xs"
              >
                {day}
              </div>
            ))}
            {cursor
              ? cells.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} className="min-h-14 sm:min-h-16" />;
                  }
                  const isToday =
                    cursor.getFullYear() === today.getFullYear() &&
                    cursor.getMonth() === today.getMonth() &&
                    day === today.getDate();
                  return (
                    <button
                      key={`day-${day}`}
                      type="button"
                      className={`flex min-h-14 flex-col items-center justify-center rounded-xl border text-sm transition-colors sm:min-h-16 ${
                        isToday
                          ? "border-[#00A6FB] bg-blue-50 font-bold text-[#0077B6]"
                          : "border-transparent font-medium text-neutral-700 hover:border-neutral-200 hover:bg-neutral-50"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })
              : WEEKDAYS.map((day) => (
                  <div
                    key={`skeleton-${day}`}
                    className="min-h-14 animate-pulse rounded-xl bg-neutral-100 sm:min-h-16"
                  />
                ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
            <h2 className="text-lg font-semibold text-neutral-900">Pricing</h2>
            <p className="mt-1 text-sm leading-relaxed text-neutral-500">
              Set your nightly base price and weekend price.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="base-price"
                  className="mb-1.5 block text-xs font-semibold text-neutral-700"
                >
                  Base price / night
                </label>
                <div className="flex items-center rounded-lg border border-neutral-300 px-3 focus-within:border-[#00A6FB]">
                  <span className="text-sm font-medium text-neutral-500">$</span>
                  <input
                    id="base-price"
                    type="number"
                    min="0"
                    defaultValue={120}
                    className="w-full border-0 bg-transparent px-2 py-2.5 text-sm font-medium text-neutral-900 outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="weekend-price"
                  className="mb-1.5 block text-xs font-semibold text-neutral-700"
                >
                  Weekend price / night
                </label>
                <div className="flex items-center rounded-lg border border-neutral-300 px-3 focus-within:border-[#00A6FB]">
                  <span className="text-sm font-medium text-neutral-500">$</span>
                  <input
                    id="weekend-price"
                    type="number"
                    min="0"
                    defaultValue={150}
                    className="w-full border-0 bg-transparent px-2 py-2.5 text-sm font-medium text-neutral-900 outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => toast.success("Pricing saved")}
                className="w-full rounded-lg bg-[#00A6FB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-500/25 transition-colors hover:bg-[#0090DB]"
              >
                Save pricing
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-neutral-900">
              Availability
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-neutral-500">
              Your calendar is synced with the availability of your listing.
            </p>
            <button
              type="button"
              onClick={() => toast("Availability settings coming soon")}
              className="mt-4 w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
            >
              Edit availability
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ListingsView() {
  const router = useRouter();
  const goToCreate = () => router.push("/hosting/listings/create");

  return (
    <div className="container-page pb-16 pt-8 md:pt-10">
      <div className="flex items-center justify-between gap-3 sm:gap-4">
        <h1 className="text-[26px] font-semibold tracking-tight text-neutral-950 sm:text-[28px] md:text-[32px]">
          Your listings
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="List view"
            onClick={() => toast("List view coming soon")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-50 text-neutral-400 ring-1 ring-black/5 transition-colors hover:bg-neutral-100 hover:text-neutral-600 sm:h-10 sm:w-10"
          >
            <HiOutlineListBullet size={20} />
          </button>
          <button
            type="button"
            aria-label="Create listing"
            onClick={goToCreate}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 ring-1 ring-black/5 transition-colors hover:bg-neutral-200 sm:h-10 sm:w-10"
          >
            <HiOutlinePlus size={20} />
          </button>
        </div>
      </div>

      <div className="flex min-h-[calc(100dvh-260px)] flex-col items-center justify-center px-2 pb-12 text-center sm:px-4">
        <ListingCardsIllustration />
        <p className="mt-10 max-w-lg text-base text-neutral-700">
          Create a listing with Mongzo Setup and start getting booked.
        </p>
        <button
          type="button"
          onClick={goToCreate}
          className="mt-5 rounded-lg bg-neutral-100 px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-200"
        >
          Create listing
        </button>
      </div>
    </div>
  );
}

export function MessagesView() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <div className="flex w-full flex-1 flex-col items-center justify-center bg-white px-6 py-16 text-center">
        <EmptyIllustration Icon={HiOutlineChatBubbleLeftRight} />
        <h2 className="mt-6 text-xl font-semibold text-neutral-900">
          You don&apos;t have any messages
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">
          Messages from guests and hosts will appear here once your listing is
          live.
        </p>
      </div>
    </div>
  );
}
