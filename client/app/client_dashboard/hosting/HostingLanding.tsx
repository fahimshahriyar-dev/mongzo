"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import type { IconType } from "react-icons";
import {
  LuArrowRightLeft,
  LuBadgeCheck,
  LuBanknote,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuChevronUp,
  LuHouse,
  LuInfo,
  LuMapPin,
  LuShieldCheck,
  LuStar,
} from "react-icons/lu";
import Footer from "../components/Footer";

const HOST_TIPS = [
  "Is my place right for hosting?",
  "How does hosting work?",
  "How do I get started?",
  "How do I get my space ready?",
  "How often do I have to host?",
  "How does Mongzo protect hosts?",
  "Are there any hosting regulations?",
];

const CARD_THEMES = [
  "from-emerald-100 to-emerald-50",
  "from-rose-100 to-rose-50",
  "from-sky-100 to-sky-50",
  "from-amber-100 to-amber-50",
  "from-violet-100 to-violet-50",
  "from-cyan-100 to-cyan-50",
  "from-lime-100 to-lime-50",
];

const CARD_EMOJI = ["🏡", "🚪", "💻", "🛏️", "📖", "🛡️", "📋"];

const FAQ_ITEMS = [
  {
    title: "Hosting basics",
    questions: [
      {
        q: "What are Mongzo's fees?",
        a: "It's free to create a listing, and Mongzo typically collects a service fee of 3% of the reservation subtotal once you get paid. In many areas, Mongzo automatically collects and pays sales and tourism taxes on your behalf.",
      },
      {
        q: "Any tips on being a great host?",
        a: "From sharing a list of your favorite local places to responding quickly to guest messages, there are lots of ways to be an excellent host.",
      },
      {
        q: "What if I have other questions?",
        a: "Local hosts are a great source for information and insights. We can connect you with an experienced Mongzo host in your area who may be able to answer additional questions.",
      },
    ],
  },
  {
    title: "Co-hosts",
    questions: [
      {
        q: "What can co-hosts help with?",
        a: "You can hire a co-host to do one thing or everything. While each co-host offers different services, they can help with things like setting up your listing, getting your home ready, managing reservations and messages, cleaning and maintenance, and assisting with onsite requests your guests may have.",
      },
      {
        q: "Can I find a co-host on Mongzo?",
        a: "Mongzo makes it easy to find and hire a high-quality, local co-host in the app. Review, message, and choose the co-host that best fits your needs.",
      },
      {
        q: "How do I pay my co-host?",
        a: "You and your co-host should agree on payment terms before they start helping you. You have the option to share a part of each booking's payout with your co-host directly through Mongzo.",
      },
    ],
  },
];

function Feature({
  icon: Icon,
  title,
  description,
}: {
  icon: IconType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-neutral-100">
        <Icon size={34} className="text-neutral-800" />
      </div>
      <h3 className="mt-8 text-2xl font-semibold text-neutral-950">{title}</h3>
      <p className="mt-3 max-w-[300px] text-base leading-relaxed text-neutral-600">{description}</p>
    </div>
  );
}

function PhoneMockup({ variant }: { variant: "detail" | "search" }) {
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[38px] border-[6px] border-neutral-900 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.16)]">
      <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-neutral-900" />
      {variant === "detail" ? (
        <div className="overflow-hidden rounded-[28px] bg-white">
          <div className="h-36 bg-gradient-to-br from-sky-200 via-emerald-100 to-amber-100" />
          <div className="p-3">
            <p className="text-[13px] font-semibold text-neutral-900">Art Deco Gem in the heart of the city</p>
            <p className="mt-1 text-[10px] text-neutral-500">Townhouse · 6 guests · 3 bedrooms · 3 beds</p>
            <div className="mt-2 flex items-center gap-2 text-[10px] font-medium text-neutral-700">
              <span>4.92 ★</span>
              <span>18 reviews</span>
            </div>
            <div className="mt-2 flex items-center gap-2 border-t border-neutral-100 pt-2">
              <div className="h-6 w-6 rounded-full bg-rose-100" />
              <span className="text-[10px] text-neutral-600">Hosted by Sophie</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-[28px] bg-white p-2">
          <div className="mb-2 rounded-full border border-neutral-200 px-2 py-1 text-[9px] text-neutral-500">
            Start your search
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-16 rounded-lg bg-gradient-to-br from-emerald-100 to-sky-100" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-amber-100 to-rose-100" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-sky-100 to-violet-100" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-rose-100 to-orange-100" />
          </div>
          <p className="mt-2 text-[10px] font-semibold text-neutral-800">Available this weekend</p>
          <div className="mt-1 h-10 rounded-lg bg-gradient-to-r from-emerald-100 to-sky-100" />
        </div>
      )}
    </div>
  );
}

export default function HostingLanding() {
  const [rate, setRate] = useState(104);
  const [faqStart, setFaqStart] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>("Hosting basics");
  const nights = 11;
  const total = (rate * nights).toLocaleString();

  const visibleTips = Array.from({ length: 3 }, (_, index) => {
    const tipIndex = (faqStart + index) % HOST_TIPS.length;
    return {
      question: HOST_TIPS[tipIndex],
      theme: CARD_THEMES[tipIndex],
      emoji: CARD_EMOJI[tipIndex],
    };
  });

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="container-page flex h-16 items-center justify-between md:h-[72px] lg:h-20">
          <Link href="/hosting" aria-label="Mongzo hosting" className="shrink-0">
            <Image
              src="/assets/images/mongzo_logo_black.png"
              alt="Mongzo"
              width={2172}
              height={724}
              priority
              className="h-[26px] w-auto sm:h-[30px]"
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-full px-2 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 sm:px-3"
            >
              <LuArrowRightLeft size={18} />
              <span className="hidden whitespace-nowrap sm:inline">Switch to travelling</span>
            </Link>

            <Link
              href="/hosting/listings/create"
              className="whitespace-nowrap rounded-full bg-[#E0416A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c62f57] sm:px-5"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
          <div className="mx-auto w-full max-w-[520px]">
            <h1 className="text-[38px] font-semibold leading-[1.1] tracking-tight text-neutral-950 sm:text-[52px]">
              Your home could make ${total} on Mongzo
            </h1>
            <p className="mt-6 text-center text-base font-medium text-neutral-800 lg:text-left">
              {nights} nights · ${rate}/night
            </p>
            <p className="text-center text-sm text-neutral-500 lg:text-left">
              Learn how we{" "}
              <button type="button" className="underline">
                estimate earnings
              </button>
            </p>

            <div className="mt-6 flex justify-center lg:justify-start">
              <input
                type="range"
                min={60}
                max={220}
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                className="h-1.5 w-full max-w-[340px] cursor-pointer appearance-none rounded-full bg-neutral-200 accent-[#E0416A]"
                aria-label="Nightly rate"
              />
            </div>

            <div className="mt-8 flex w-full max-w-[420px] items-center gap-3 rounded-full border border-neutral-300 px-5 py-4 shadow-sm">
              <LuMapPin size={18} className="shrink-0 text-neutral-500" />
              <span className="truncate text-sm text-neutral-700">
                Dhaka · Entire place · 2 bedrooms
              </span>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-[560px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 sm:h-[520px]">
            <iframe
              title="Explore rates near you"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.2000%2C23.6400%2C90.5600%2C23.8800&layer=mapnik&marker=23.7800%2C90.4070"
              className="pointer-events-none h-full w-full border-0"
              loading="lazy"
            />
            <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-800 shadow-md">
              Explore rates near you
            </div>
            {[
              { label: "$74", top: "34%", left: "52%" },
              { label: "$115", top: "30%", left: "35%" },
              { label: "$242", top: "30%", left: "62%" },
              { label: "$91", top: "37%", left: "41%" },
              { label: "$215", top: "37%", left: "60%" },
              { label: "$113", top: "44%", left: "38%" },
              { label: "$105", top: "44%", left: "56%" },
              { label: "$75", top: "50%", left: "34%" },
              { label: "$183", top: "50%", left: "54%" },
              { label: "$144", top: "58%", left: "36%" },
              { label: "$130", top: "56%", left: "60%" },
              { label: "$199", top: "64%", left: "52%" },
            ].map((marker) => (
              <span
                key={`${marker.label}-${marker.top}-${marker.left}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-semibold text-neutral-900 shadow"
                style={{ top: marker.top, left: marker.left }}
              >
                {marker.label}
              </span>
            ))}
            <span className="absolute left-[52%] top-[42%] flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E0416A] text-white shadow-lg ring-4 ring-white/70">
              <LuHouse size={18} />
            </span>
            <div className="absolute bottom-4 right-4 flex flex-col overflow-hidden rounded-lg bg-white shadow-md">
              <span className="flex h-8 w-8 items-center justify-center text-lg text-neutral-700">+</span>
              <span className="flex h-8 w-8 items-center justify-center border-t border-neutral-200 text-lg text-neutral-700">
                −
              </span>
            </div>
          </div>
        </section>

        <section className="container-page">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-[#f7f6f3] px-6 py-7 sm:flex-row sm:px-10">
            <div className="flex shrink-0 -space-x-4">
              <Image
                src="/assets/images/owner.jpeg"
                alt="Host specialist"
                width={96}
                height={96}
                className="h-20 w-20 rounded-full border-4 border-white object-cover"
              />
              <Image
                src="/assets/images/head_of_operations.jpeg"
                alt="Host specialist"
                width={96}
                height={96}
                className="h-20 w-20 rounded-full border-4 border-white object-cover"
              />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-semibold text-neutral-950">Curious about hosting?</h2>
              <p className="mt-1 text-base text-neutral-600">Get helpful tips from Mongzo specialists.</p>
            </div>
            <button
              type="button"
              onClick={() => toast("A hosting specialist will reach out soon.")}
              className="shrink-0 rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Let&apos;s talk
            </button>
          </div>
        </section>

        <section className="container-page py-20 text-center lg:py-28">
          <h2 className="mx-auto max-w-[700px] text-[38px] font-semibold leading-[1.08] tracking-tight text-neutral-950 sm:text-[56px]">
            Join millions of hosts on Mongzo
          </h2>

          <div className="mx-auto mt-16 grid max-w-[1000px] gap-14 sm:grid-cols-3">
            <Feature
              icon={LuHouse}
              title="It's easy"
              description="Create a listing in just a few steps, and get 1-1 support from experienced hosts at any time."
            />
            <Feature
              icon={LuBanknote}
              title="It's worth it"
              description="Getting started is free. You set your price, and we only collect a fee after you've gotten paid."
            />
            <Feature
              icon={LuShieldCheck}
              title="You're protected"
              description="Peace of mind for your home and belongings every time you host on Mongzo."
            />
          </div>
        </section>

        <section className="container-page py-20 text-center">
          <h2 className="mx-auto max-w-[760px] text-[38px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[52px]">
            A co-host can help you get started
          </h2>
          <p className="mx-auto mt-6 max-w-[620px] text-lg leading-relaxed text-neutral-600">
            Now you can hire a local co-host to help create your listing, get your space ready, and
            more.
          </p>
          <button
            type="button"
            onClick={() => toast("Co-host directory coming soon.")}
            className="mt-10 rounded-full bg-neutral-900 px-10 py-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            Find a co-host
          </button>
          <p className="mt-8 text-xs text-neutral-500">Co-hosts displayed for illustrative purposes only.</p>

          <div className="mt-20">
            <p className="text-3xl font-semibold tracking-tight text-neutral-950">
              mongzo<span className="text-[#E0416A]">cover</span>
            </p>
            <p className="text-sm text-neutral-700">for Hosts</p>
            <h2 className="mx-auto mt-10 max-w-[760px] text-[38px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[52px]">
              When you host, you&apos;re protected
            </h2>
            <p className="mx-auto mt-6 max-w-[560px] text-lg leading-relaxed text-neutral-600">
              Top-to-bottom protection, included every time you host.
            </p>

            <div className="mx-auto mt-14 max-w-[700px] text-left">
              {[
                "Up to $3M damage protection",
                "Up to $1M liability insurance",
                "24-hour safety line",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-t border-neutral-200 py-6 last:border-b"
                >
                  <span className="text-base text-neutral-800">{item}</span>
                  <LuCheck size={20} className="text-green-600" />
                </div>
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-[700px] text-sm leading-relaxed text-neutral-500">
              Host Damage Protection reimburses for certain guest damages during Mongzo stays.
              It&apos;s not insurance and may apply if guests don&apos;t pay. Liability insurance is
              provided by 3rd parties.
            </p>

            <button
              type="button"
              onClick={() => toast("Mongzo Cover details coming soon.")}
              className="mt-8 rounded-full bg-neutral-900 px-10 py-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Learn about Mongzo Cover
            </button>

            <div className="mx-auto mt-20 max-w-[760px]">
              <h3 className="text-2xl font-medium text-neutral-800">
                Plus additional safeguards and features:
              </h3>
              <div className="mt-12 grid gap-10 sm:grid-cols-2">
                <div className="flex flex-col items-center text-center sm:border-r sm:border-neutral-200">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-[#E0416A]">
                    <LuBadgeCheck size={32} />
                  </span>
                  <h4 className="mt-5 text-lg font-semibold text-neutral-950">Guest identity verification</h4>
                  <p className="mt-2 max-w-[280px] text-base leading-relaxed text-neutral-600">
                    Mongzo&apos;s processes help ensure booking guests are genuine.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                    <LuStar size={32} />
                  </span>
                  <h4 className="mt-5 text-lg font-semibold text-neutral-950">Profiles &amp; reviews</h4>
                  <p className="mt-2 max-w-[280px] text-base leading-relaxed text-neutral-600">
                    View info, ratings, and past trips for every guest that books.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-page py-20 text-center">
          <h2 className="mx-auto max-w-[700px] text-[38px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[52px]">
            Your place looks great on Mongzo
          </h2>
          <div className="mx-auto mt-14 grid max-w-[900px] gap-12 sm:grid-cols-2">
            <div>
              <div className="rounded-2xl bg-[#f4f3f0] p-6">
                <PhoneMockup variant="detail" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-neutral-950">Beautiful listings made easy</h3>
              <p className="mt-2 text-base leading-relaxed text-neutral-600">
                Your photos, amenities, and unique features, showcased automatically.
              </p>
            </div>
            <div>
              <div className="rounded-2xl bg-[#f4f3f0] p-6">
                <PhoneMockup variant="search" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-neutral-950">Show up where guests book</h3>
              <p className="mt-2 text-base leading-relaxed text-neutral-600">
                Your listing is smartly served to guests looking to stay in your city.
              </p>
            </div>
          </div>
        </section>

        <section className="container-page py-16">
          <div className="border-t border-neutral-200 pt-16">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 via-rose-100 to-sky-100">
                <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
                  <rect width="400" height="300" fill="url(#sky)" />
                  <defs>
                    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde7c8" />
                      <stop offset="55%" stopColor="#f7c9b6" />
                      <stop offset="100%" stopColor="#b7d9ec" />
                    </linearGradient>
                  </defs>
                  <rect x="150" y="80" width="120" height="220" rx="8" fill="#f4f0e8" />
                  <rect x="160" y="95" width="100" height="6" fill="#d9cfbf" />
                  <rect x="160" y="110" width="100" height="6" fill="#d9cfbf" />
                  <rect x="170" y="140" width="24" height="24" fill="#b9d4df" />
                  <rect x="206" y="140" width="24" height="24" fill="#b9d4df" />
                  <rect x="242" y="140" width="24" height="24" fill="#b9d4df" />
                  <rect x="170" y="180" width="24" height="24" fill="#b9d4df" />
                  <rect x="206" y="180" width="24" height="24" fill="#b9d4df" />
                  <rect x="242" y="180" width="24" height="24" fill="#b9d4df" />
                  <rect x="120" y="210" width="40" height="90" fill="#e8dcc7" />
                  <rect x="270" y="190" width="60" height="110" fill="#ece3d4" />
                  <circle cx="75" cy="235" r="34" fill="#68a06a" />
                  <circle cx="320" cy="245" r="28" fill="#7aae6d" />
                  <circle cx="290" cy="260" r="20" fill="#8fbd7c" />
                  <rect x="330" y="250" width="6" height="50" fill="#8a6a4c" />
                </svg>
              </div>
              <div>
                <h2 className="text-[32px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[40px]">
                  Hosting isn&apos;t only for homeowners
                </h2>
                <p className="mt-5 max-w-[480px] text-lg leading-relaxed text-neutral-600">
                  Mongzo-friendly apartments make it easy for you to rent, host, and earn extra income
                  when you&apos;re away.
                </p>
                <button type="button" className="mt-5 text-base font-semibold text-neutral-900 underline">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="container-page py-20">
          <h2 className="mx-auto max-w-[700px] text-center text-[38px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[56px]">
            Your questions, answered
          </h2>

          <div className="mx-auto mt-16 max-w-[1000px]">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-medium text-neutral-800">Top questions</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous questions"
                  onClick={() =>
                    setFaqStart((prev) => (prev - 1 + HOST_TIPS.length) % HOST_TIPS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  <LuChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next questions"
                  onClick={() => setFaqStart((prev) => (prev + 1) % HOST_TIPS.length)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  <LuChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {visibleTips.map((tip) => (
                <button
                  key={tip.question}
                  type="button"
                  onClick={() => toast("Answer coming soon.")}
                  className="text-left"
                >
                  <div
                    className={`flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br ${tip.theme} text-6xl`}
                  >
                    {tip.emoji}
                  </div>
                  <p className="mt-3 text-base font-medium text-neutral-900 underline underline-offset-2">
                    {tip.question}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-16">
              {FAQ_ITEMS.map((section) => {
                const isOpen = openFaq === section.title;
                return (
                  <div key={section.title} className="border-t border-neutral-200 last:border-b">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : section.title)}
                      className="flex w-full items-center justify-between gap-4 py-7 text-left"
                    >
                      <span className="text-xl font-medium text-neutral-800">{section.title}</span>
                      {isOpen ? <LuChevronUp size={22} /> : <LuChevronDown size={22} />}
                    </button>

                    {isOpen && (
                      <div className="space-y-6 pb-8">
                        {section.questions.map((item) => (
                          <div key={item.q}>
                            <h4 className="text-base font-semibold text-neutral-900">{item.q}</h4>
                            <p className="mt-1 text-base leading-relaxed text-neutral-600">{item.a}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <h3 className="text-xl font-semibold text-neutral-900">Still have questions?</h3>
              <p className="mt-2 text-base text-neutral-600">
                Get answers from an experienced local host.
              </p>
              <button
                type="button"
                onClick={() => toast("We'll connect you with a local host soon.")}
                className="mt-6 rounded-full bg-neutral-900 px-14 py-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Ask a host
              </button>
            </div>

            <div className="mt-16 border-t border-neutral-200 pt-6 text-sm leading-relaxed text-neutral-600">
              <p>
                Hosts on the Co-Host Network typically have high ratings, low cancellation rates, and
                established Mongzo hosting experience. Ratings are based on guest reviews for listings
                they host or co-host and may not represent the co-host&apos;s unique services.
              </p>
              <p className="mt-3">
                Co-Host Network is powered by Mongzo Global Services Limited. Available in select
                locations only.
              </p>
            </div>
          </div>
        </section>

        <div className="border-t border-neutral-200">
          <div className="container-page flex items-start gap-2 py-8 text-sm text-neutral-500">
            <LuInfo size={16} className="mt-0.5 shrink-0" />
            <p>Hosting availability, earnings, and protections vary by location and listing.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
