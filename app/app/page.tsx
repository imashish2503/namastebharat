import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Namaste — Namaste — Omegle Alternative for Random Anonymous Video Chat",
  description: "Join the conversation. Random anonymous video chats. Safe, anonymous, and culturally rich like India.",
};

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col font-sans text-white selection:bg-orange-500/30 bg-zinc-950">
      
      {/* --- HERO SECTION --- */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden py-24 md:py-32 lg:py-40">
        
        {/* Backgrounds */}
        <div className="absolute inset-0 -z-20 opacity-40 mix-blend-soft-light" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #202020 0%, #000000 100%)' }} />
        <div className="pattern-kilim absolute inset-0 -z-10 opacity-60" />
        
        {/* Animated Chakra (Centered perfectly behind content) */}
        <div aria-hidden="true" className="chakra absolute opacity-30" 
             style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

        <div className="container relative z-10 px-4 text-center">
          
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-900/20 px-3 py-1 text-xs font-bold text-orange-200 mb-6 uppercase tracking-widest animate-fade-in-up">
            By India, Uniting the World
          </span>

          <h1 className="font-heading mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            {/* Hardcoded Hex values to guarantee gradient visibility */}
            <span className="inline-block bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#138808] bg-clip-text text-transparent pb-2 pr-2">
              Namaste
            </span>
            <br className="md:hidden" />
            <span className="text-white">connects souls.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 md:text-xl leading-relaxed">
            Experience the warmth of <span className="text-white font-medium italic">Atithi Devo Bhava</span>. 
            Randomly match with people globally to share stories, culture, and smiles.
          </p>

          {/* CTA Buttons - Using Link ensures no Client Component errors */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/meet"
              className="inline-flex items-center justify-center rounded-lg bg-[#FF671F] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-500/20 transition-transform hover:scale-105 w-full sm:w-auto"
            >
              Start Matching
            </Link>
            
            <Link
              href="/policy"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 py-4 text-lg font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 w-full sm:w-auto"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* --- CULTURE GRID --- */}
      <section className="relative z-10 bg-zinc-950 py-20 border-t border-white/5">
        <div className="container px-4">
          <div className="grid gap-6 md:grid-cols-3">
            
            {/* Card 1 */}
            <article className="card-glass group p-8 transition-colors hover:bg-zinc-900/80">
              <div className="mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">🪔</div>
              <h3 className="font-heading text-2xl text-white mb-3">Festivals & Traditions</h3>
              <p className="text-zinc-400 leading-relaxed">
                From the lights of Diwali to the colors of Holi. Share the stories behind the celebrations that unite us.
              </p>
            </article>

            {/* Card 2 */}
            <article className="card-glass group p-8 transition-colors hover:bg-zinc-900/80">
              <div className="mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">🍛</div>
              <h3 className="font-heading text-2xl text-white mb-3">Flavours of India</h3>
              <p className="text-zinc-400 leading-relaxed">
                Debate over the best Biryani or discuss street food secrets. Food is the ultimate language of love.
              </p>
            </article>

            {/* Card 3 */}
            <article className="card-glass group p-8 transition-colors hover:bg-zinc-900/80">
              <div className="mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">🏏</div>
              <h3 className="font-heading text-2xl text-white mb-3">Cricket & Cinema</h3>
              <p className="text-zinc-400 leading-relaxed">
                Bond over the latest IPL match or your favorite Bollywood classic. Entertainment knows no borders.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* --- INTEREST TAGS --- */}
      <section className="py-20 bg-zinc-900/30 border-t border-white/5">
        <div className="container max-w-4xl px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
            Find your tribe
          </h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Bollywood", "Yoga", "Startups", "Travel", "Music", 
              "History", "Tech", "Language Exchange", "Wellness", "Art"
            ].map((tag) => (
              <Link 
                key={tag}
                href={`/meet?topic=${tag.toLowerCase()}`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 hover:border-orange-500/50 hover:text-white transition-all hover:bg-orange-500/10"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}