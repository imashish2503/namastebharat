import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import Link from "next/link";

// Font Setup
const headingFont = localFont({
  src: "../../public/fonts/CalSans-SemiBold.woff2",
  variable: "--font-heading",
});

const textFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-text",
});

export default function TermsAndConditions() {
  return (
    <div className={`${headingFont.variable} ${textFont.variable} min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-orange-500/30`}>
      
      {/* Brand Ribbon */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-white to-emerald-500 sticky top-0 z-50" />

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        
        {/* Header Section */}
        <header className="mb-12 border-b border-zinc-800 pb-8">
          <Link
            href="/"
            aria-label="Back to homepage"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 group"
          >
            <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors border border-zinc-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
            </div>
            <span className="text-sm font-medium">Return to Chat</span>
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-heading">
            Terms & Conditions
          </h1>
          <p className="mt-4 text-zinc-400 text-sm md:text-base max-w-2xl">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </header>

        {/* Content Section */}
        <article className="prose prose-invert max-w-none space-y-10 text-sm md:text-base leading-relaxed text-zinc-300">
          
          {/* Introduction */}
          <section className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
            <h2 className="text-xl font-semibold text-white mb-3 font-heading">Welcome to Namaste</h2>
            <p className="mb-4">
              Namaste is a peer-to-peer (P2P) social discovery platform designed to help you connect with people from across India and the world. 
              Our philosophy is built on respect and privacy.
            </p>
            <p className="mb-4">
              <strong>How we protect your privacy:</strong> We utilize WebRTC technology to establish direct connections between users. 
              We do <span className="text-orange-400">not</span> store your video, audio, or chat text on our servers. 
              We act solely as a signaling bridge to introduce two people; once connected, the data flows directly between you and your partner.
            </p>
            <p>
              In strict network environments, we may use TURN servers to relay encrypted media packets to bypass firewalls, but these packets are transient and never recorded.
            </p>
          </section>

          {/* Clauses */}
          <section className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">1. Acceptance of Terms</h3>
              <p>
                By accessing or using Namaste, you agree to comply with and be bound by these terms. 
                If you do not agree, you may not use our services. You must be at least 16 years old to use Namaste.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">2. User Conduct & Safety</h3>
              <p className="mb-2">
                We strive to create a clean, friendly environment. You agree <strong>NOT</strong> to:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                <li>Broadcast nudity, sexually explicit content, or violence.</li>
                <li>Harass, bully, hate-speech, or threaten other users.</li>
                <li>Promote illegal acts or commercial services (spam).</li>
                <li>Use bots or automated software to access the platform.</li>
              </ul>
              <p className="mt-2 text-red-400 text-xs">
                Violation of these rules will result in an immediate and permanent ban based on your IP address/device fingerprint.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">3. Privacy Policy Summary</h3>
              <p>
                Because Namaste is a P2P service, we do not possess your chat logs. However, we may collect anonymous analytics (e.g., number of users online) 
                and IP addresses temporarily for moderation and banning purposes to ensure community safety.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">4. Disclaimer of Warranties</h3>
              <p>
                Namaste is provided on an "as is" basis. While we strive for stability, we cannot guarantee that the service will always be uninterrupted or error-free. 
                Video quality depends heavily on your internet connection and device capabilities.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">5. Limitation of Liability</h3>
              <p>
                In no event shall Namaste, its creators, or affiliates be liable for any interactions that occur between users. 
                You interact with strangers at your own risk. Please exercise caution and never share sensitive personal information (like your address or financial details).
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2 font-heading">6. Modifications</h3>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the platform signifies your acceptance of updated terms.
              </p>
            </div>
          </section>

          {/* Footer / Contact */}
          <footer className="pt-8 mt-12 border-t border-zinc-800 text-center md:text-left">
             <h3 className="text-lg font-semibold text-white mb-2 font-heading">Contact & Support</h3>
             <p className="text-zinc-500">
               Questions? Found a bug? Reach out to us.
             </p>
          </footer>

        </article>
      </div>
    </div>
  );
}