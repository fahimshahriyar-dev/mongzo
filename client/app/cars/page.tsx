import { Suspense } from "react";
import CarsClientPage from "./CarsClientPage";

export default function CarsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0077b6] flex items-center justify-center text-neutral-400">
          Loading cars...
        </div>
      }
    >
      <CarsClientPage />
    </Suspense>
  );
}
