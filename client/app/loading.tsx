export default function Loading() {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-white/85 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center">
          <div className="h-11 w-11 rounded-full border-2 border-blue-600/20 border-t-blue-600 animate-spin" />
          <div className="absolute h-5 w-5 rounded-full border-2 border-sky-400/30 border-b-sky-400 animate-spin [animation-direction:reverse]" />
        </div>
        <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
          Loading...
        </span>
      </div>
    </div>
  );
}
