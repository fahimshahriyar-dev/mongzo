"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import type { IconType } from "react-icons";
import {
  LuBrush,
  LuBuilding2,
  LuCalendarCheck,
  LuCamera,
  LuCaravan,
  LuCastle,
  LuCctv,
  LuCheck,
  LuCoffee,
  LuContainer,
  LuCookingPot,
  LuDoorOpen,
  LuDroplets,
  LuEllipsis,
  LuGripVertical,
  LuHotel,
  LuHouse,
  LuInfo,
  LuLandmark,
  LuMapPin,
  LuMaximize2,
  LuMic,
  LuMinus,
  LuMountain,
  LuPlus,
  LuRefrigerator,
  LuSailboat,
  LuShell,
  LuSnowflake,
  LuSparkles,
  LuStore,
  LuSwords,
  LuTent,
  LuThermometer,
  LuTractor,
  LuTreePine,
  LuTv,
  LuUsers,
  LuWashingMachine,
  LuWarehouse,
  LuWifi,
  LuWind,
  LuX,
  LuZap,
} from "react-icons/lu";

type Phase = 1 | 2 | 3;

type StepId =
  | "intro1"
  | "propertyType"
  | "placeType"
  | "locationPin"
  | "locationPrivacy"
  | "basics"
  | "intro2"
  | "amenities"
  | "photos"
  | "title"
  | "highlights"
  | "description"
  | "intro3"
  | "booking"
  | "pricing"
  | "discounts"
  | "safety"
  | "finalDetails";

interface StepDef {
  id: StepId;
  slug: string;
  phase: Phase;
  local: number;
}

const STEPS: StepDef[] = [
  { id: "intro1", slug: "about-your-place", phase: 1, local: 0 },
  { id: "propertyType", slug: "property-type", phase: 1, local: 0.25 },
  { id: "placeType", slug: "place-type", phase: 1, local: 0.5 },
  { id: "locationPin", slug: "location", phase: 1, local: 0.7 },
  { id: "locationPrivacy", slug: "location-privacy", phase: 1, local: 0.85 },
  { id: "basics", slug: "floor-plan", phase: 1, local: 1 },
  { id: "intro2", slug: "stand-out", phase: 2, local: 0 },
  { id: "amenities", slug: "amenities", phase: 2, local: 0.25 },
  { id: "photos", slug: "photos", phase: 2, local: 0.45 },
  { id: "title", slug: "title", phase: 2, local: 0.6 },
  { id: "highlights", slug: "highlights", phase: 2, local: 0.8 },
  { id: "description", slug: "description", phase: 2, local: 1 },
  { id: "intro3", slug: "finish-setup", phase: 3, local: 0 },
  { id: "booking", slug: "instant-book", phase: 3, local: 0.2 },
  { id: "pricing", slug: "pricing", phase: 3, local: 0.4 },
  { id: "discounts", slug: "discount", phase: 3, local: 0.6 },
  { id: "safety", slug: "legal", phase: 3, local: 0.8 },
  { id: "finalDetails", slug: "know-your-customer", phase: 3, local: 1 },
];

const CREATE_PATH = "/hosting/listings/create";

function stepIndexFromSlug(slug?: string) {
  const index = STEPS.findIndex((step) => step.slug === slug);
  return index >= 0 ? index : 0;
}

const PROPERTY_TYPES: { name: string; icon: IconType }[] = [
  { name: "House", icon: LuHouse },
  { name: "Apartment", icon: LuBuilding2 },
  { name: "Barn", icon: LuWarehouse },
  { name: "Bed & breakfast", icon: LuCoffee },
  { name: "Boat", icon: LuSailboat },
  { name: "Cabin", icon: LuTreePine },
  { name: "Camper/RV", icon: LuCaravan },
  { name: "Casa particular", icon: LuLandmark },
  { name: "Castle", icon: LuCastle },
  { name: "Cave", icon: LuMountain },
  { name: "Container", icon: LuContainer },
  { name: "Cycladic home", icon: LuShell },
  { name: "Dammuso", icon: LuHotel },
  { name: "Dome", icon: LuTent },
  { name: "Earth home", icon: LuStore },
  { name: "Farm", icon: LuTractor },
  { name: "Guesthouse", icon: LuDoorOpen },
  { name: "Hotel", icon: LuHotel },
];

const PLACE_TYPES: { name: string; description: string; icon: IconType }[] = [
  {
    name: "An entire place",
    description: "Guests have the whole place to themselves.",
    icon: LuHouse,
  },
  {
    name: "A room",
    description: "Guests have their own room in a home, plus access to shared spaces.",
    icon: LuDoorOpen,
  },
  {
    name: "A shared room in a hostel",
    description:
      "Guests sleep in a shared room in a professionally managed hostel with staff onsite 24/7.",
    icon: LuUsers,
  },
];

const AMENITIES: { name: string; icon: IconType }[] = [
  { name: "Air conditioning", icon: LuSnowflake },
  { name: "Dryer", icon: LuWind },
  { name: "Essentials", icon: LuSparkles },
  { name: "Heating", icon: LuThermometer },
  { name: "Hot water", icon: LuDroplets },
  { name: "Kitchen", icon: LuCookingPot },
  { name: "Refrigerator", icon: LuRefrigerator },
  { name: "TV", icon: LuTv },
  { name: "Washer", icon: LuWashingMachine },
  { name: "Wifi", icon: LuWifi },
];

const HIGHLIGHTS: { name: string; icon: IconType }[] = [
  { name: "Peaceful", icon: LuTreePine },
  { name: "Unique", icon: LuSparkles },
  { name: "Family-friendly", icon: LuUsers },
  { name: "Stylish", icon: LuBrush },
  { name: "Central", icon: LuMapPin },
  { name: "Spacious", icon: LuMaximize2 },
];

interface PhotoItem {
  id: string;
  url: string;
  name: string;
}

function isoPoint(x: number, y: number, z: number) {
  return `${(320 + (x - y) * 25.98).toFixed(1)},${(250 + (x + y) * 15 - z * 30).toFixed(1)}`;
}

function IsoBox({
  x0,
  y0,
  x1,
  y1,
  z0,
  z1,
  top,
  left,
  right,
}: {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  z0: number;
  z1: number;
  top: string;
  left: string;
  right: string;
}) {
  return (
    <g>
      <polygon
        points={`${isoPoint(x0, y0, z1)} ${isoPoint(x1, y0, z1)} ${isoPoint(x1, y1, z1)} ${isoPoint(x0, y1, z1)}`}
        fill={top}
      />
      <polygon
        points={`${isoPoint(x1, y0, z1)} ${isoPoint(x1, y1, z1)} ${isoPoint(x1, y1, z0)} ${isoPoint(x1, y0, z0)}`}
        fill={right}
      />
      <polygon
        points={`${isoPoint(x0, y1, z1)} ${isoPoint(x1, y1, z1)} ${isoPoint(x1, y1, z0)} ${isoPoint(x0, y1, z0)}`}
        fill={left}
      />
    </g>
  );
}

function IsoHouse({ variant }: { variant: 1 | 2 | 3 }) {
  const walls = {
    1: { top: "#f7f2ea", left: "#ece2d4", right: "#ddcfba", roof: "#b08a63" },
    2: { top: "#fbf6ef", left: "#eddfce", right: "#dcc7ac", roof: "#9c6b45" },
    3: { top: "#f5f6f7", left: "#e5e7e9", right: "#d2d5d8", roof: "#3f4548" },
  }[variant];

  return (
    <svg
      viewBox="0 0 640 520"
      className="h-auto w-full max-w-[520px]"
      aria-hidden="true"
    >
      <ellipse cx="330" cy="440" rx="220" ry="48" fill="#000000" opacity="0.06" />

      <IsoBox x0={0} y0={0} x1={9} y1={6} z0={0} z1={4} top={walls.top} left={walls.left} right={walls.right} />
      <IsoBox x0={3} y0={1} x1={9} y1={5} z0={4} z1={7} top={walls.top} left={walls.left} right={walls.right} />
      <IsoBox x0={2.6} y0={0.6} x1={9.4} y1={5.4} z0={7} z1={7.35} top={walls.roof} left={walls.roof} right={walls.roof} />

      <polygon points={`${isoPoint(4, 5, 4.4)} ${isoPoint(6, 5, 4.4)} ${isoPoint(6, 5, 6.4)} ${isoPoint(4, 5, 6.4)}`} fill="#bcd6e6" stroke="#9ab8cc" strokeWidth="1" />
      <polygon points={`${isoPoint(6.6, 5, 4.4)} ${isoPoint(8.4, 5, 4.4)} ${isoPoint(8.4, 5, 6.4)} ${isoPoint(6.6, 5, 6.4)}`} fill="#bcd6e6" stroke="#9ab8cc" strokeWidth="1" />
      <polygon points={`${isoPoint(9, 1.6, 4.6)} ${isoPoint(9, 3.2, 4.6)} ${isoPoint(9, 3.2, 6.4)} ${isoPoint(9, 1.6, 6.4)}`} fill="#bcd6e6" stroke="#9ab8cc" strokeWidth="1" />

      <polygon points={`${isoPoint(1, 6, 0.3)} ${isoPoint(3, 6, 0.3)} ${isoPoint(3, 6, 2.6)} ${isoPoint(1, 6, 2.6)}`} fill="#bcd6e6" stroke="#9ab8cc" strokeWidth="1" />
      <polygon points={`${isoPoint(4, 6, 0.3)} ${isoPoint(6, 6, 0.3)} ${isoPoint(6, 6, 2.6)} ${isoPoint(4, 6, 2.6)}`} fill="#bcd6e6" stroke="#9ab8cc" strokeWidth="1" />
      <polygon points={`${isoPoint(7.2, 6, 0)} ${isoPoint(8.6, 6, 0)} ${isoPoint(8.6, 6, 2.4)} ${isoPoint(7.2, 6, 2.4)}`} fill="#8a6a4c" stroke="#6f5238" strokeWidth="1" />

      <polygon points={`${isoPoint(0, 6, 4)} ${isoPoint(9, 6, 4)} ${isoPoint(9, 6, 3.85)} ${isoPoint(0, 6, 3.85)}`} fill="#c9b79f" />

      <path d={`M ${isoPoint(9, 0.6, 4.05)}`} stroke="#c4b39c" strokeWidth="2" fill="none" />

      {variant === 3 && (
        <>
          <polygon points={`${isoPoint(3.4, 1.6, 7.36)} ${isoPoint(5, 1.6, 7.36)} ${isoPoint(5, 3.4, 7.36)} ${isoPoint(3.4, 3.4, 7.36)}`} fill="#2f5d8a" stroke="#24496d" strokeWidth="1" />
          <polygon points={`${isoPoint(5.3, 1.6, 7.36)} ${isoPoint(6.9, 1.6, 7.36)} ${isoPoint(6.9, 3.4, 7.36)} ${isoPoint(5.3, 3.4, 7.36)}`} fill="#2f5d8a" stroke="#24496d" strokeWidth="1" />
        </>
      )}

      <ellipse cx={170} cy={400} rx="26" ry="18" fill="#6f9e58" />
      <ellipse cx={150} cy={412} rx="20" ry="14" fill="#7fae66" />
      <ellipse cx={520} cy={390} rx="30" ry="20" fill="#6f9e58" />
      <ellipse cx={544} cy={402} rx="18" ry="12" fill="#7fae66" />
      <rect x="534" y="330" width="7" height="60" rx="3" fill="#8a6a4c" />
      <ellipse cx="537" cy="322" rx="34" ry="26" fill="#7fae66" />
    </svg>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  min?: number;
}) {
  return (
    <div className="flex items-center justify-between border-b border-neutral-200 py-5 last:border-b-0">
      <span className="text-base text-neutral-900">{label}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300"
        >
          <LuMinus size={18} />
        </button>
        <span className="w-5 text-center text-base text-neutral-800">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100"
        >
          <LuPlus size={18} />
        </button>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
        checked ? "bg-neutral-900" : "bg-neutral-300"
      }`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function MapCard({
  children,
  overlays,
}: {
  children?: React.ReactNode;
  overlays?: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto mt-8 h-[360px] w-full max-w-[560px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 sm:h-[420px]">
      <iframe
        title="Listing location map"
        src="https://www.openstreetmap.org/export/embed.html?bbox=90.3800%2C23.7280%2C90.4320%2C23.7640&layer=mapnik&marker=23.7460%2C90.4060"
        className="pointer-events-none h-full w-full border-0"
        loading="lazy"
      />

      <div className="absolute inset-x-3 top-3 flex items-center gap-2 rounded-full bg-white px-4 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.15)] sm:inset-x-5">
        <LuMapPin className="shrink-0 text-neutral-800" size={18} />
        <span className="truncate text-sm text-neutral-800">
          W Shantibagh Rd, Dhaka, Bangladesh
        </span>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg ring-4 ring-white/60">
          <LuHouse size={20} />
        </div>
        {children}
      </div>

      {overlays}

      <div className="absolute left-3 top-1/2 flex -translate-y-1/2 flex-col overflow-hidden rounded-lg bg-white shadow-md">
        <span className="flex h-8 w-8 items-center justify-center text-lg text-neutral-700">+</span>
        <span className="flex h-8 w-8 items-center justify-center border-t border-neutral-200 text-lg text-neutral-700">−</span>
      </div>
    </div>
  );
}

export default function CreateListingFlow({ initialSlug }: { initialSlug?: string }) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(() => stepIndexFromSlug(initialSlug));
  const [exitOpen, setExitOpen] = useState(false);

  const [propertyType, setPropertyType] = useState<string | null>(null);
  const [placeType, setPlaceType] = useState<string | null>(null);
  const [guests, setGuests] = useState(4);
  const [bedrooms, setBedrooms] = useState(1);
  const [beds, setBeds] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [title, setTitle] = useState("");
  const [highlights, setHighlights] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [bookingMode, setBookingMode] = useState<"approve" | "instant">("approve");
  const [basePrice, setBasePrice] = useState(29);
  const [weekendAdjustment, setWeekendAdjustment] = useState(1);
  const [discounts, setDiscounts] = useState({
    topRated: true,
    newListing: true,
    weekly: true,
    lastMinute: true,
  });
  const [weeklyDiscount, setWeeklyDiscount] = useState(10);
  const [lastMinuteDiscount, setLastMinuteDiscount] = useState(7);
  const [safety, setSafety] = useState({ camera: false, noise: false, weapons: false });
  const [showPrecise, setShowPrecise] = useState(true);
  const [address, setAddress] = useState({
    country: "Bangladesh",
    street: "",
    apt: "",
    city: "",
    province: "",
    postal: "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;
  const isFirst = stepIndex === 0;

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [stepIndex]);

  useEffect(() => {
    const desiredPath = `${CREATE_PATH}/${STEPS[stepIndex].slug}`;
    window.history.replaceState(window.history.state, "", desiredPath);
    window.history.pushState(window.history.state, "", desiredPath);

    const handlePopState = () => {
      window.history.pushState(window.history.state, "", window.location.href);
      setExitOpen(true);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (exitOpen) {
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") setExitOpen(false);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [exitOpen]);

  const canProceed = (() => {
    switch (step.id) {
      case "propertyType":
        return Boolean(propertyType);
      case "placeType":
        return Boolean(placeType);
      case "photos":
        return photos.length >= 5;
      case "title":
        return title.trim().length > 0;
      case "description":
        return description.trim().length > 0;
      case "finalDetails":
        return address.street.trim().length > 0 && address.city.trim().length > 0;
      default:
        return true;
    }
  })();

  const toggleInList = (
    list: string[],
    value: string,
    setter: (next: string[]) => void,
    max?: number,
  ) => {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else if (!max || list.length < max) {
      setter([...list, value]);
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
        url: URL.createObjectURL(file),
        name: file.name,
      }));
    if (next.length) setPhotos((prev) => [...prev, ...next]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((photo) => photo.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((photo) => photo.id !== id);
    });
  };

  const reorderPhotos = (from: number, to: number) => {
    setPhotos((prev) => {
      if (from === to) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const goToStep = (nextIndex: number) => {
    const next = Math.min(Math.max(nextIndex, 0), STEPS.length - 1);
    if (next === stepIndex) return;
    setStepIndex(next);
    const nextPath = `${CREATE_PATH}/${STEPS[next].slug}`;
    window.history.replaceState(window.history.state, "", nextPath);
    window.history.pushState(window.history.state, "", nextPath);
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(
        "mongzo_listing_draft",
        JSON.stringify({
          step: step.id,
          propertyType,
          placeType,
          guests,
          bedrooms,
          beds,
          bathrooms,
          amenities,
          title,
          highlights,
          description,
          bookingMode,
          basePrice,
          weekendAdjustment,
          discounts,
          weeklyDiscount,
          lastMinuteDiscount,
          safety,
          showPrecise,
          address,
          photoNames: photos.map((photo) => photo.name),
        }),
      );
    } catch {
      // ignore storage errors
    }
    router.push("/hosting/today");
  };

  const goNext = () => {
    if (!canProceed) return;
    if (step.id === "highlights" && !description.trim()) {
      const selected = highlights.length ? highlights.join(" and ").toLowerCase() : "unique";
      setDescription(
        `Take it easy at this ${selected} getaway. ${title || "Your place"} has everything you need for a comfortable, memorable stay.`,
      );
    }
    if (isLast) {
      toast.success("Listing created successfully");
      router.push("/hosting/listings");
      return;
    }
    goToStep(stepIndex + 1);
  };

  const goBack = () => {
    if (isFirst) return;
    goToStep(stepIndex - 1);
  };

  const progressForPhase = (phase: Phase) => {
    if (step.phase > phase) return 1;
    if (step.phase < phase) return 0;
    return step.local;
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="container-page relative flex h-16 items-center justify-between gap-4 md:h-[72px] lg:h-20">
          <button
            type="button"
            onClick={() => router.push("/hosting/listings")}
            aria-label="Mongzo hosting"
            className="shrink-0"
          >
            <Image
              src="/assets/images/mongzo_logo_black.png"
              alt="Mongzo"
              width={2172}
              height={724}
              priority
              className="h-[26px] w-auto sm:h-[30px]"
            />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {!isFirst && (
              <button
                type="button"
                onClick={() => toast("Visit the Help Center for answers.")}
                className="hidden rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 sm:block"
              >
                Questions?
              </button>
            )}
            <button
              type="button"
              onClick={() => setExitOpen(true)}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
            >
              Save &amp; exit
            </button>
          </div>
        </div>
      </header>

      <main ref={contentRef} className="flex-1 px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
        <div className="mx-auto w-full max-w-[1120px]">
          {step.id === "intro1" && (
            <IntroScreen
              step="Step 1"
              title="Tell us about your place"
              description="In this step, we'll ask you which type of property you have and if guests will book the entire place or just a room. Then let us know the location and how many guests can stay."
              variant={1}
            />
          )}

          {step.id === "propertyType" && (
            <div className="mx-auto max-w-[820px]">
              <h1 className="mt-6 text-center text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Which of these best describes your place?
              </h1>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PROPERTY_TYPES.map(({ name, icon: Icon }) => {
                  const selected = propertyType === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setPropertyType(name)}
                      className={`flex h-[104px] flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                          : "border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      <Icon size={28} className="text-neutral-800" />
                      <span className="text-sm font-medium text-neutral-900">{name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step.id === "placeType" && (
            <div className="mx-auto max-w-[640px]">
              <h1 className="mt-6 text-[26px] font-semibold tracking-tight sm:text-[32px]">
                What type of place will guests have?
              </h1>

              <div className="mt-8 space-y-3">
                {PLACE_TYPES.map(({ name, description: desc, icon: Icon }) => {
                  const selected = placeType === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setPlaceType(name)}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border p-5 text-left transition-all ${
                        selected
                          ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                          : "border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      <span>
                        <span className="block text-base font-semibold text-neutral-900">{name}</span>
                        <span className="mt-1 block text-sm text-neutral-500">{desc}</span>
                      </span>
                      <Icon size={30} className="shrink-0 text-neutral-700" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step.id === "locationPin" && (
            <div className="mx-auto max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Is the pin in the right spot?
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                Your address is only shared with guests after they&apos;ve made a reservation.
              </p>
              <MapCard>
                <div className="absolute left-1/2 top-full mt-3 w-max -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white shadow-lg">
                  Drag the map to reposition the pin
                </div>
              </MapCard>
            </div>
          )}

          {step.id === "locationPrivacy" && (
            <div className="mx-auto max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Choose how guests see your location on a map
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                We only share your address after guests book. Until then, they&apos;ll see an
                approximate location.
              </p>
              <MapCard
                overlays={
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-[0_6px_20px_rgba(0,0,0,0.15)] sm:inset-x-5">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">Show precise location</p>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        Let guests see your home&apos;s exact location on the map before they book.{" "}
                        <button type="button" className="underline">
                          Learn more
                        </button>
                      </p>
                    </div>
                    <Toggle checked={showPrecise} onChange={setShowPrecise} />
                  </div>
                }
              />
            </div>
          )}

          {step.id === "basics" && (
            <div className="mx-auto max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Share some basics about your place
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                You&apos;ll add more details later, like bed types.
              </p>

              <div className="mt-8">
                <Stepper label="Overnight guests" value={guests} min={1} onChange={setGuests} />
                <Stepper label="Bedrooms" value={bedrooms} min={0} onChange={setBedrooms} />
                <Stepper label="Beds" value={beds} min={1} onChange={setBeds} />
                <Stepper label="Bathrooms" value={bathrooms} min={1} onChange={setBathrooms} />
              </div>
            </div>
          )}

          {step.id === "intro2" && (
            <IntroScreen
              step="Step 2"
              title="Make your place stand out"
              description="In this step, you'll add some of the amenities your place offers, plus 5 or more photos. Then, you'll create a title and description."
              variant={2}
            />
          )}

          {step.id === "amenities" && (
            <div className="mx-auto max-w-[760px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Tell guests which amenities they&apos;ll find at your place
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                You can add more amenities after you publish your listing.
              </p>

              <h2 className="mt-8 text-sm font-semibold text-neutral-900">Basics</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {AMENITIES.map(({ name, icon: Icon }) => {
                  const selected = amenities.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => toggleInList(amenities, name, setAmenities)}
                      className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                          : "border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      <Icon size={28} className="text-neutral-800" />
                      <span className="text-sm font-medium text-neutral-900">{name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step.id === "photos" && (
            <div className="mx-auto max-w-[760px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                    {photos.length ? "Choose at least 5 photos" : "Add some photos of your apartment"}
                  </h1>
                  <p className="mt-2 text-base text-neutral-500">
                    {photos.length
                      ? "Drag to reorder"
                      : "You'll need 5 photos to get started. You can add more or make changes later."}
                  </p>
                </div>
                {photos.length > 0 && (
                  <button
                    type="button"
                    aria-label="Add more photos"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-200"
                  >
                    <LuPlus size={22} />
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(event) => handleFiles(event.target.files)}
              />

              {photos.length === 0 ? (
                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 px-6 py-16">
                  <LuCamera className="text-6xl text-neutral-700" />
                  <div className="mt-6 flex w-full max-w-[280px] flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                    >
                      Add from computer
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full rounded-lg border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-50"
                    >
                      Add from phone
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-8">
                  <PhotoTile
                    photo={photos[0]}
                    index={0}
                    cover
                    onRemove={removePhoto}
                    onReorder={reorderPhotos}
                  />

                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {photos.slice(1).map((photo, index) => (
                      <PhotoTile
                        key={photo.id}
                        photo={photo}
                        index={index + 1}
                        onRemove={removePhoto}
                        onReorder={reorderPhotos}
                      />
                    ))}
                  </div>

                  {photos.length < 5 && (
                    <p className="mt-4 text-sm text-neutral-500">
                      Add {5 - photos.length} more photo{5 - photos.length === 1 ? "" : "s"} to continue.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {step.id === "title" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Now, let&apos;s give your apartment a title
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                Short titles work best. Have fun with it—you can always change it later.
              </p>

              <textarea
                value={title}
                maxLength={50}
                onChange={(event) => setTitle(event.target.value)}
                rows={6}
                className="mt-8 w-full resize-none rounded-xl border border-neutral-300 p-4 text-base text-neutral-900 outline-none transition-colors focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
              />
              <p className="mt-2 text-sm text-neutral-500">{title.length}/50</p>
            </div>
          )}

          {step.id === "highlights" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Next, let&apos;s describe your apartment
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                Choose up to 2 highlights. We&apos;ll use these to get your description started.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {HIGHLIGHTS.map(({ name, icon: Icon }) => {
                  const selected = highlights.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => toggleInList(highlights, name, setHighlights, 2)}
                      className={`flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-medium transition-all ${
                        selected
                          ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                          : "border-neutral-300 hover:border-neutral-500"
                      }`}
                    >
                      <Icon size={18} />
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step.id === "description" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Create your description
              </h1>
              <p className="mt-2 text-base text-neutral-500">Share what makes your place special.</p>

              <div className="relative mt-8">
                <textarea
                  value={description}
                  maxLength={500}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={10}
                  className="w-full resize-none rounded-xl border border-neutral-300 p-4 text-base text-neutral-900 outline-none transition-colors focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                />
                {description.trim().length > 0 && (
                  <span className="absolute bottom-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-white">
                    <LuCheck size={14} />
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-neutral-500">{description.length}/500</p>
            </div>
          )}

          {step.id === "intro3" && (
            <IntroScreen
              step="Step 3"
              title="Finish up and publish"
              description="Finally, you'll choose booking settings, set up pricing, and publish your listing."
              variant={3}
            />
          )}

          {step.id === "booking" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Pick your booking settings
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                You can change this at any time.{" "}
                <button type="button" className="underline">
                  Learn more
                </button>
              </p>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => setBookingMode("approve")}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-5 text-left transition-all ${
                    bookingMode === "approve"
                      ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                      : "border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <span>
                    <span className="block text-base font-semibold text-neutral-900">
                      Approve your first 5 bookings
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-green-700">Recommended</span>
                    <span className="mt-1 block text-sm text-neutral-500">
                      Start by reviewing reservation requests, then switch to Instant Book, so
                      guests can book automatically.
                    </span>
                  </span>
                  <LuCalendarCheck size={30} className="shrink-0 text-neutral-800" />
                </button>

                <button
                  type="button"
                  onClick={() => setBookingMode("instant")}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-5 text-left transition-all ${
                    bookingMode === "instant"
                      ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                      : "border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <span>
                    <span className="block text-base font-semibold text-neutral-900">Use Instant Book</span>
                    <span className="mt-1 block text-sm text-neutral-500">
                      Let guests book automatically.
                    </span>
                  </span>
                  <LuZap size={28} className="shrink-0 text-neutral-800" />
                </button>
              </div>
            </div>
          )}

          {step.id === "pricing" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Now, set your prices
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                These suggestions are based on guest demand for similar listings.{" "}
                <button type="button" className="underline">
                  Learn more
                </button>
              </p>

              <div className="mt-8 space-y-3">
                <label className="block cursor-text rounded-xl border border-neutral-200 p-4 transition-colors focus-within:border-neutral-900">
                  <span className="block text-xs font-medium text-neutral-500">Base price</span>
                  <span className="mt-1 flex items-center text-2xl font-semibold text-neutral-900">
                    $
                    <input
                      type="number"
                      min={1}
                      value={basePrice}
                      onChange={(event) => setBasePrice(Number(event.target.value) || 0)}
                      className="w-full bg-transparent pl-1 text-2xl font-semibold outline-none"
                    />
                  </span>
                </label>

                <div className="rounded-xl border border-neutral-200 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div>
                      <span className="block text-xs font-medium text-neutral-500">
                        Weekend adjustment
                      </span>
                      <span className="mt-1 flex items-center text-2xl font-semibold text-neutral-900">
                        +
                        <input
                          type="number"
                          min={0}
                          value={weekendAdjustment}
                          onChange={(event) => setWeekendAdjustment(Number(event.target.value) || 0)}
                          className="w-16 bg-transparent pl-1 text-2xl font-semibold outline-none"
                        />
                        %
                      </span>
                    </div>
                    <span className="text-xs text-neutral-500 sm:text-right">
                      ${Math.round(basePrice * (1 + weekendAdjustment / 100))} for Fri and Sat
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => toast("Similar listings open in a new view")}
                  className="flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm transition-colors hover:bg-neutral-50"
                >
                  <LuMapPin size={18} className="text-rose-600" /> View similar listings
                </button>
              </div>
            </div>
          )}

          {step.id === "discounts" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">Add discounts</h1>
              <p className="mt-2 text-base text-neutral-500">
                Help your place stand out to get booked faster and earn your first reviews.{" "}
                <button type="button" className="underline">
                  Learn more
                </button>
              </p>

              <div className="mt-8 space-y-3">
                <DiscountRow
                  percent="15%"
                  title="Top-rated guests discount"
                  description="For guests rated 4.8+ with at least 3 reviews"
                  checked={discounts.topRated}
                  onChange={(v) => setDiscounts((prev) => ({ ...prev, topRated: v }))}
                  extra={
                    <button type="button" className="text-xs text-neutral-500 underline">
                      Combines with other discounts
                    </button>
                  }
                />
                <DiscountRow
                  percent="20%"
                  title="New listing promotion"
                  description="Available until your listing has 3 reviews or gets booked 10 times"
                  checked={discounts.newListing}
                  onChange={(v) => setDiscounts((prev) => ({ ...prev, newListing: v }))}
                />
                <DiscountRow
                  percent={
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={weeklyDiscount}
                      onChange={(event) => setWeeklyDiscount(Number(event.target.value) || 0)}
                      className="w-10 bg-transparent text-center outline-none"
                    />
                  }
                  title="Weekly discount"
                  description="For stays of 7 nights or more"
                  checked={discounts.weekly}
                  onChange={(v) => setDiscounts((prev) => ({ ...prev, weekly: v }))}
                />
                <DiscountRow
                  percent={
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={lastMinuteDiscount}
                      onChange={(event) => setLastMinuteDiscount(Number(event.target.value) || 0)}
                      className="w-10 bg-transparent text-center outline-none"
                    />
                  }
                  title="Last-minute discount"
                  description="For stays booked 14 days or less before arrival"
                  checked={discounts.lastMinute}
                  onChange={(v) => setDiscounts((prev) => ({ ...prev, lastMinute: v }))}
                />
              </div>
            </div>
          )}

          {step.id === "safety" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Share safety details
              </h1>

              <div className="mt-6 flex items-center gap-2">
                <h2 className="text-base font-semibold text-neutral-900">
                  Does your place have any of these?
                </h2>
                <button type="button" aria-label="More information" className="text-neutral-600">
                  <LuInfo size={18} />
                </button>
              </div>

              <div className="mt-4 space-y-2">
                <SafetyRow
                  label="Exterior security camera present"
                  icon={LuCctv}
                  checked={safety.camera}
                  onChange={(v) => setSafety((prev) => ({ ...prev, camera: v }))}
                />
                <SafetyRow
                  label="Noise decibel monitor present"
                  icon={LuMic}
                  checked={safety.noise}
                  onChange={(v) => setSafety((prev) => ({ ...prev, noise: v }))}
                />
                <SafetyRow
                  label="Weapon(s) on the property"
                  icon={LuSwords}
                  checked={safety.weapons}
                  onChange={(v) => setSafety((prev) => ({ ...prev, weapons: v }))}
                />
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-6">
                <h2 className="text-base font-semibold text-neutral-900">Important things to know</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Security cameras that monitor indoor spaces are not allowed even if they&apos;re
                  turned off. All exterior security cameras must be disclosed.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Be sure to comply with your local laws and review Mongzo&apos;s guest and Host fees.
                </p>
              </div>
            </div>
          )}

          {step.id === "finalDetails" && (
            <div className="mx-auto mt-10 max-w-[640px]">
              <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
                Provide a few final details
              </h1>
              <p className="mt-2 text-base text-neutral-500">
                This is required to comply with financial regulations and helps us prevent fraud.
              </p>

              <h2 className="mt-8 text-base font-semibold text-neutral-900">
                What&apos;s your residential address?
              </h2>
              <p className="mt-1 text-sm text-neutral-500">Guests won&apos;t see this information.</p>

              <div className="mt-5 overflow-hidden rounded-xl border border-neutral-300">
                <label className="block border-b border-neutral-300 px-4 py-3 focus-within:bg-neutral-50">
                  <span className="block text-xs text-neutral-500">Country / region</span>
                  <select
                    value={address.country}
                    onChange={(event) => setAddress((prev) => ({ ...prev, country: event.target.value }))}
                    className="mt-0.5 w-full bg-transparent text-base text-neutral-900 outline-none"
                  >
                    <option>Bangladesh</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>India</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </label>

                <AddressField
                  placeholder="Street address"
                  value={address.street}
                  onChange={(v) => setAddress((prev) => ({ ...prev, street: v }))}
                />
                <AddressField
                  placeholder="Apt, floor, bldg (if applicable)"
                  value={address.apt}
                  onChange={(v) => setAddress((prev) => ({ ...prev, apt: v }))}
                />
                <AddressField
                  placeholder="City / town / village"
                  value={address.city}
                  onChange={(v) => setAddress((prev) => ({ ...prev, city: v }))}
                />
                <AddressField
                  placeholder="Province / state / territory (if applicable)"
                  value={address.province}
                  onChange={(v) => setAddress((prev) => ({ ...prev, province: v }))}
                />
                <AddressField
                  placeholder="Postal code (if applicable)"
                  value={address.postal}
                  onChange={(v) => setAddress((prev) => ({ ...prev, postal: v }))}
                  last
                />
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-6">
                <h2 className="text-base font-semibold text-neutral-900">
                  Are you hosting as a business?
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  This means your business is most likely registered with your government.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-30 bg-white">
        <div className="flex gap-1">
          {([1, 2, 3] as Phase[]).map((phase) => (
            <div key={phase} className="h-[3px] flex-1 bg-neutral-200">
              <div
                className="h-full bg-neutral-900 transition-all duration-300"
                style={{ width: `${progressForPhase(phase) * 100}%` }}
              />
            </div>
          ))}
        </div>

        <div className="container-page flex items-center justify-between gap-3 py-4">
          <button
            type="button"
            onClick={goBack}
            className={`shrink-0 text-sm font-semibold text-neutral-900 underline-offset-4 hover:underline ${
              isFirst ? "invisible" : ""
            }`}
          >
            Back
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={!canProceed}
            className={`shrink-0 rounded-lg px-5 py-3 text-sm font-semibold transition-colors sm:px-6 ${
              canProceed
                ? "bg-neutral-900 text-white hover:bg-neutral-800"
                : "cursor-not-allowed bg-neutral-100 text-neutral-400"
            }`}
          >
            {isLast ? "Create listing" : "Next"}
          </button>
        </div>
      </footer>

      {exitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[520px] overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between px-6 pt-6">
              <h2 className="text-lg font-semibold text-neutral-900">
                Are you sure you want to exit?
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setExitOpen(false)}
                className="text-neutral-700 transition-colors hover:text-neutral-900"
              >
                <LuX size={20} />
              </button>
            </div>

            <p className="px-6 pb-6 pt-5 text-sm text-neutral-700">
              Your progress up until now has been saved.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-6 py-4">
              <button
                type="button"
                onClick={saveDraft}
                className="text-sm font-semibold text-neutral-900 underline underline-offset-4"
              >
                Save as draft
              </button>
              <button
                type="button"
                onClick={() => setExitOpen(false)}
                className="rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Keep working
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function IntroScreen({
  step,
  title,
  description,
  variant,
}: {
  step: string;
  title: string;
  description: string;
  variant: 1 | 2 | 3;
}) {
  return (
    <div className="grid min-h-[calc(100dvh-260px)] items-center gap-10 lg:grid-cols-2">
      <div className="max-w-[440px]">
        <p className="text-sm font-medium text-neutral-800">{step}</p>
        <h1 className="mt-3 text-[34px] font-semibold leading-tight tracking-tight text-neutral-950 sm:text-[44px]">
          {title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-neutral-600">{description}</p>
      </div>
      <div className="flex justify-center lg:justify-end">
        <IsoHouse variant={variant} />
      </div>
    </div>
  );
}

function PhotoTile({
  photo,
  index,
  cover,
  onRemove,
  onReorder,
}: {
  photo: PhotoItem;
  index: number;
  cover?: boolean;
  onRemove: (id: string) => void;
  onReorder: (from: number, to: number) => void;
}) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragOver(false);
        const from = Number(event.dataTransfer.getData("text/plain"));
        onReorder(from, index);
      }}
      className={`group relative overflow-hidden rounded-xl bg-neutral-100 transition-all ${
        cover ? "aspect-[3/2] w-full" : "aspect-square w-full"
      } ${dragOver ? "ring-2 ring-neutral-900" : ""}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.url} alt={photo.name} className="h-full w-full object-cover" />

      {cover ? (
        <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-neutral-900 shadow">
          Cover Photo
        </span>
      ) : (
        <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-600 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          <LuGripVertical size={16} />
        </span>
      )}

      <button
        type="button"
        aria-label="Photo options"
        onClick={() => onRemove(photo.id)}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow transition-colors hover:bg-white"
      >
        <LuEllipsis size={18} />
      </button>
    </div>
  );
}

function DiscountRow({
  percent,
  title,
  description,
  checked,
  onChange,
  extra,
}: {
  percent: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  extra?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 p-4">
      <div className="flex items-start gap-4">
        <span className="flex min-h-10 min-w-[52px] items-center justify-center rounded-lg border border-neutral-300 px-2 text-sm font-semibold text-neutral-900">
          {percent}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-medium text-neutral-900">{title}</p>
          <p className="mt-0.5 text-sm text-neutral-500">{description}</p>
        </div>
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
            checked
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-300 bg-white text-transparent"
          }`}
        >
          <LuCheck size={16} />
        </button>
      </div>
      {extra && <div className="mt-3 border-t border-neutral-200 pt-2 text-center">{extra}</div>}
    </div>
  );
}

function SafetyRow({
  label,
  icon: Icon,
  checked,
  onChange,
}: {
  label: string;
  icon: IconType;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span className="flex items-center gap-3 text-sm text-neutral-800">
        <Icon size={18} className="text-neutral-500" />
        {label}
      </span>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
          checked
            ? "border-neutral-900 bg-neutral-900 text-white"
            : "border-neutral-400 bg-white text-transparent"
        }`}
      >
        <LuCheck size={14} />
      </button>
    </label>
  );
}

function AddressField({
  placeholder,
  value,
  onChange,
  last,
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  last?: boolean;
}) {
  return (
    <label
      className={`block px-4 py-3 focus-within:bg-neutral-50 ${
        last ? "" : "border-b border-neutral-300"
      }`}
    >
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full bg-transparent text-base text-neutral-900 placeholder:text-neutral-500 outline-none"
      />
    </label>
  );
}
