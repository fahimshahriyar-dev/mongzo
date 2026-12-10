"use client";
import { usePathname } from "next/navigation";
import HostNavbar from "../client_dashboard/hosting/HostNavbar";

export default function HostingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLanding = pathname === "/hosting" || pathname === "/hosting/";
  const isCreateFlow = pathname.startsWith("/hosting/listings/create");

  if (isLanding || isCreateFlow) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <HostNavbar />
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
