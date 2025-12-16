import Link from "next/link";

export default function NotFound() {
  return (
    // ... same wrapper divs ...
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link 
              href="/" 
              className="rounded-lg bg-orange-600 px-8 py-3 font-bold text-white shadow-lg hover:scale-105 transition-transform"
            >
              Return Home
            </Link>
            
            {/* Replaced Button with Link -> No error! */}
            <Link 
              href="/meet"
              className="rounded-lg border border-white/10 bg-white/5 px-8 py-3 font-medium text-white hover:bg-white/10 transition-colors"
            >
              Start Chatting
            </Link>
          </div>
    // ... rest of code
  );
}