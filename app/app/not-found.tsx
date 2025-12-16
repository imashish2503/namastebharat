import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-zinc-950 text-white font-sans selection:bg-orange-500/30">
      
      {/* 1. Background Atmosphere (Reusing your global CSS classes) */}
      <div className="pattern-kilim absolute inset-0 opacity-40 mix-blend-overlay" />
      
      {/* 2. The Rotating Chakra (Large, centered behind text) */}
      <div className="chakra opacity-20 scale-150" aria-hidden="true" />

      {/* 3. Top Ribbon */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[rgb(var(--saffron))] via-white to-[rgb(var(--green))]" />

      <div className="container relative z-10 px-6 text-center">
        
        {/* 4. The 404 Number with Tricolor Gradient */}
        <h1 className="font-heading text-9xl md:text-[12rem] font-bold leading-none tracking-tighter select-none">
          <span className="bg-gradient-to-b from-[rgb(var(--saffron))] via-white to-[rgb(var(--green))] bg-clip-text text-transparent drop-shadow-2xl">
            404
          </span>
        </h1>

        <div className="space-y-6 mt-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Lost in the crowd?
          </h2>
          
          <p className="text-zinc-400 max-w-md mx-auto text-lg leading-relaxed">
            The page you are looking for has wandered off. <br />
            Let's get you back to the conversation.
          </p>

          {/* 5. Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link 
              href="/" 
              className="btn btn-primary px-8 py-3 text-lg shadow-orange-500/20 shadow-xl"
            >
              Return Home
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="btn btn-secondary px-8 py-3 text-lg backdrop-blur-md bg-white/5 border border-white/10 text-white hover:bg-white/10"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-8 text-zinc-600 text-xs font-medium tracking-widest uppercase">
        Namaste
      </div>
    </div>
  );
}