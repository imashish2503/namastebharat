"use client";

import Image from "next/image";
import Link from "next/link";

export default function AppBar({ online = 0 }: { online?: number | string }) {
  
  // Optional: Helper to format high numbers (e.g. 1200 -> 1.2k)
  const formatCount = (n: number | string) => {
    const num = Number(n);
    if (isNaN(num)) return "—";
    return new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(num);
  };

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800">
      {/* Tricolor Ribbon: Saffron -> White -> Green */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-white to-emerald-500" />

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          
          {/* Left: Logo & Branding */}
          <Link href="/" aria-label="Home" className="inline-flex items-center gap-2 group">
            <div className="relative h-8 w-auto">
                <Image
                src="/logo.svg"
                width={112}
                height={40}
                alt="Namaste logo"
                className="h-full w-auto object-contain transition-transform group-hover:scale-105"
                priority
                />
            </div>
            <span className="hidden sm:block text-white/90 font-semibold tracking-tight group-hover:text-white transition-colors">
              Namaste
            </span>
          </Link>

          {/* Right: Status & Actions */}
          <div className="flex items-center gap-4 text-white/90">
            
            {/* Live Counter */}
            <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-full border border-zinc-700/50">
                <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-medium text-zinc-300">
                <span className="tabular-nums text-white">{formatCount(online)}</span> Online
                </span>
            </div>

            {/* Changed Home Icon to Rules/Info (Better for Chat Apps) */}
            <button
              aria-label="Safety Guidelines"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => alert("Open Safety Modal here")} // Replace with your modal logic
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
              </svg>
            </button>
            
          </div>
        </div>
      </div>
    </header>
  );
}