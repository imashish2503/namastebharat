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
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-900/20 px-3 py-1 text-xs font-bold text-orange-200 mb-6 uppercase tracking-widest">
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
              Privacy Commitment
            </Link>
          </div>
        </div>
      </section>

      {/* --- SEO RICH CONTENT (Crucial for AdSense Approval) --- */}
      <section className="py-20 bg-zinc-900/50 border-y border-white/5">
        <div className="container px-4">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading">The Spirit of Namaste</h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        Namaste is more than just a random video chat. It is a bridge built on Indian values, 
                        designed to foster genuine human connections in a safe, anonymous digital environment.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <h4 className="text-[#FF671F] font-bold text-xl uppercase tracking-wider text-sm">Ethical Socializing</h4>
                        <p className="text-zinc-300 leading-relaxed">
                            Following the philosophy that "The Guest is God," Namaste encourages users to interact 
                            with respect. Our matchmaking ensures that you meet real people, not bots, 
                            who are eager to share their world with you.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-[#138808] font-bold text-xl uppercase tracking-wider text-sm">Safety First</h4>
                        <p className="text-zinc-300 leading-relaxed">
                            We prioritize your digital wellbeing. By removing the need for registration, 
                            we ensure your personal data stays yours. Enjoy anonymous conversations 
                            secured by end-to-peer logic and community moderation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* --- CULTURE GRID --- */}
      <section className="relative z-10 bg-zinc-950 py-20">
        <div className="container px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🪔</div>
              <h3 className="font-heading text-2xl text-white mb-3">Festivals & Traditions</h3>
              <p className="text-zinc-400 leading-relaxed">
                From the lights of Diwali to the colors of Holi. Connect with global citizens to share 
                the deep cultural roots that make India unique.
              </p>
            </article>

            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🍛</div>
              <h3 className="font-heading text-2xl text-white mb-3">Flavours of the East</h3>
              <p className="text-zinc-400 leading-relaxed">
                Exchange street food secrets and discuss the ultimate Biryani recipes. 
                Food is a language everyone speaks on Namaste.
              </p>
            </article>

            <article className="card-glass group p-8 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-all">
              <div className="mb-4 text-4xl">🏏</div>
              <h3 className="font-heading text-2xl text-white mb-3">Cricket & Cinema</h3>
              <p className="text-zinc-400 leading-relaxed">
                Whether you're an IPL fanatic or a Bollywood buff, find your tribe and bond 
                over the entertainment that unites over a billion people.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* --- RESTORED INTEREST TAGS --- */}
      <section className="py-20 bg-zinc-900/30 border-t border-white/5">
        <div className="container max-w-4xl px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
            Filter by Interest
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

      {/* --- FAQ SECTION (Added for text depth) --- */}
      <section className="py-20 border-t border-white/5 bg-zinc-950">
        <div className="container max-w-4xl px-4">
            <h2 className="text-3xl font-bold font-heading text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h5 className="font-bold text-white mb-2">What makes Namaste different from Omegle?</h5>
                    <p className="text-zinc-400 text-sm">Namaste focuses on a respectful, culturally-rich experience inspired by Indian hospitality, whereas older platforms often lacked moderation.</p>
                </div>
                <div>
                    <h5 className="font-bold text-white mb-2">Is the video chat truly anonymous?</h5>
                    <p className="text-zinc-400 text-sm">Yes. We do not require logins, names, or emails to start chatting. You remain anonymous unless you choose to share details.</p>
                </div>
            </div>
        </div>
      </section>

    </main>
  );
}