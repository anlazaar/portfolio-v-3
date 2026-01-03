import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen w-full bg-[#050505] text-white flex flex-col items-center justify-center relative overflow-hidden font-mono">
      {/* Glitch Effect Text */}
      <h1 className="text-[20vw] font-black leading-none opacity-10 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        404
      </h1>

      <div className="relative z-10 text-center space-y-6">
        <div className="flex items-center justify-center gap-2 text-accent animate-pulse">
          <div className="w-2 h-2 bg-accent rounded-full" />
          <span className="text-sm uppercase tracking-widest">
            System Error
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold uppercase">
          Signal Lost
        </h2>

        <p className="text-gray-400 max-w-md mx-auto">
          The requested resource could not be located in the system
          architecture. Return to the main terminal immediately.
        </p>

        <Link
          href="/"
          className="inline-block border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-3 text-sm font-medium uppercase tracking-wider transition-all hover:border-accent hover:text-accent mt-8"
        >
          Reboot System
        </Link>
      </div>

      {/* Decorative Noise */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{ backgroundImage: 'url("data:image/svg+xml,...")' }} // Use your noise SVG here
      />
    </div>
  );
}
