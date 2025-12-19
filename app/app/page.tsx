import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Namaste — Omegle Alternative for Random Anonymous Video Chat",
  description: "Join Namaste, the premier Indian Omegle alternative. Connect for safe, random anonymous video chats globally. Celebrate Indian culture through Atithi Devo Bhava.",
};

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col font-sans text-white selection:bg-orange-500/30 bg-zinc-950">
      
      {/* --- HERO SECTION --- */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden py-24 md:py-32 lg:py-40">
        <div className="absolute inset-0 -z-20 opacity-40 mix-blend-soft-light" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #202020 0%, #000000 100%)' }} />
        
        <div className="container relative z-10 px-4 text-center">
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-900/20 px-3 py-1 text-xs font-bold text-orange-200 mb-6 uppercase tracking-widest animate-fade-in-up">
            By India, Uniting the World
          </span>

          <h1 className="font-heading mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            <span className="inline-block bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#138808] bg-clip-text text-transparent pb-2 pr-2">
              Namaste
            </span>
            <br className="md:hidden" />
            <span className="text-white"> connects souls.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 md:text-xl leading-relaxed">
            Experience the warmth of <span className="text-white font-medium italic">Atithi Devo Bhava</span>. 
            The modern way to match with strangers globally and share Indian hospitality.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/meet"
              className="inline-flex items-center justify-center rounded-lg bg-[#FF671F] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-500/20 transition-transform hover:scale-105 w-full sm:w-auto"
            >
              Start Matching Now
            </Link>
            
            <Link
              href="/policy"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 py-4 text-lg font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 w-full sm:w-auto"
            >
              Our Privacy Commitments
            </Link>
          </div>
        </div>
      </section>

      {/* --- SEO RICH CONTENT SECTION (AdSense "HoneyPot") --- */}
      <section className="py-20 bg-zinc-900/50">
        <div className="container px-4">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading">Why Choose Namaste?</h2>
                    <p className="text-zinc-400 text-lg">In an era of digital isolation, Namaste brings the global village closer together through the lens of Indian values and safe communication.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <h4 className="text-[#FF671F] font-bold text-xl">The Concept of Atithi Devo Bhava</h4>
                        <p className="text-zinc-300 leading-relaxed">
                            Unlike traditional random video chat platforms, Namaste is built on the Vedic philosophy that "The Guest is God." Our community is encouraged to treat every stranger with respect, curiosity, and kindness, creating a safe space for cultural exchange.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-[#138808] font-bold text-xl">Safe & Anonymous Networking</h4>
                        <p className="text-zinc-300 leading-relaxed">
                            Privacy is at our core. Namaste allows you to connect without revealing personal details. Our matchmaking algorithm prioritizes high-quality interactions, ensuring you meet real people looking for genuine conversation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* --- CULTURE GRID --- */}
      <section className="relative z-10 bg-zinc-950 py-20 border-t border-white/5">
        <div className="container px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🪔</div>
              <h3 className="font-heading text-2xl text-white mb-3">Festivals & Traditions</h3>
              <p className="text-zinc-400 leading-relaxed">
                Connect and celebrate! Share the magic of Indian festivals like Diwali and Holi with friends from every corner of the planet.
              </p>
            </article>

            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🍛</div>
              <h3 className="font-heading text-2xl text-white mb-3">Flavours & Stories</h3>
              <p className="text-zinc-400 leading-relaxed">
                From street food secrets to the world-famous Biryani debates. Discover why food is the ultimate bridge between cultures.
              </p>
            </article>

            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🏏</div>
              <h3 className="font-heading text-2xl text-white mb-3">Cinema & Cricket</h3>
              <p className="text-zinc-400 leading-relaxed">
                Whether it's the roar of the IPL or the drama of a Bollywood blockbuster, find people who share your passion for entertainment.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* --- FAQ / GUIDELINES SECTION (Critical for AdSense) --- */}
      <section className="py-20 border-t border-white/5">
        <div className="container max-w-4xl px-4">
            <h2 className="text-3xl font-bold font-heading text-center mb-12">Common Questions</h2>
            <div className="space-y-8">
                <div>
                    <h5 className="font-bold text-white mb-2">Is Namaste free to use?</h5>
                    <p className="text-zinc-400">Yes, Namaste is a free random video chat service. We aim to keep global communication accessible to everyone without barriers.</p>
                </div>
                <div>
                    <h5 className="font-bold text-white mb-2">How do I stay safe while chatting?</h5>
                    <p className="text-zinc-400">We recommend never sharing personal contact information. Use our platform to talk, but keep your private identity secure until you trust the other person.</p>
                </div>
            </div>
        </div>
      </section>

    </main>
  );
}