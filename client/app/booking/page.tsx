import { Suspense } from "react";
import Navbar from "../client_dashboard/components/Navbar";
import Home from "../client_dashboard/Home/Home";

export default function BookingPage() {
  return (
    <div className="min-h-screen flex flex-col no-scrollbar">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="h-screen w-full bg-white flex items-center justify-center">
              Loading...
            </div>
          }
        >
          <Home openOnMount />
        </Suspense>
      </main>
    </div>
  );
}
