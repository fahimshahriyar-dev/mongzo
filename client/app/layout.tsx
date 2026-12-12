import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Poppins, Archivo_Black, Orbitron, MonteCarlo } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Providers } from "./provider";
import RouteLoader from "./client_dashboard/components/RouteLoader";
import IntroSplash from "./client_dashboard/Home/IntroSplash";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-Poppins",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
});

const monteCarlo = MonteCarlo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-monte-carlo",
});

export const metadata: Metadata = {
  title: "Mongzo — Bespoke Luxury Travel, Flights & Stays",
  description:
    "Mongzo is a bespoke luxury travel agency. Book curated hotels, flights, car rentals, eSIMs, and travel insurance worldwide — all in one place.",
  keywords:
    "Mongzo, luxury travel agency, bespoke travel, hotels, flights, car rentals, eSIM, travel insurance",
  icons: {
    icon: "/assets/images/mongzo_logo.png",
    apple: "/assets/images/mongzo_logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/images/mongzo_logo_black.png"
        />
        <link
          rel="preload"
          as="audio"
          href="/assets/sound/announcement.mp3"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
      if (typeof window !== "undefined" && window.location.hostname === "localhost") return;
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://tpembars.com/NTk2ODg5.js?t=596889';
      document.head.appendChild(script);
  })();`,
          }}
        />
      </head>
      <body
        className={`${poppins.variable} ${archivoBlack.variable} ${orbitron.variable} ${monteCarlo.variable} font-Poppins antialiased`}
      >
        <Providers>
          <IntroSplash />
          <Suspense fallback={null}>
            <RouteLoader />
          </Suspense>
          {children}
          <Toaster position="top-center" reverseOrder={false} />
        </Providers>
      </body>
    </html>
  );
}
