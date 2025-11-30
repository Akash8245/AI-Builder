import Link from 'next/link';

const stats = [
  { label: 'Websites shipped', value: '12K+' },
  { label: 'Avg. build time', value: '37s' },
  { label: 'Team productivity', value: '4.2×' },
];

const steps = [
  { title: 'Describe it', body: 'Tell the AI what you need—brand voice, sections, colors, goals.' },
  { title: 'Chat + refine', body: 'Iterate in a conversational editor. Ask for tweaks, sections, rewrites.' },
  { title: 'Publish instantly', body: 'Generate a live link in one click and share it with the world.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_45%)]" />
      <div className="relative">
        <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="text-2xl font-semibold tracking-tight">NovaSites</div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#workflow" className="hover:text-white transition-colors">
              Workflow
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-full border border-white/10 text-sm text-slate-200 hover:text-white hover:border-white transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 rounded-full bg-white text-slate-900 font-semibold text-sm hover:-translate-y-0.5 transition-transform"
            >
              Start for free
            </Link>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 pb-24">
          <section className="text-center py-20 space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-sm text-slate-300 border border-white/10">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              AI workspace for marketing & founders
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
              From blank page
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                {' '}
                to launch-ready site{' '}
              </span>
              in a single conversation.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
              NovaSites writes, designs, iterates and deploys your marketing site as you chat. Ask for a hero revamp,
              tweak the typography, or launch a new product page—everything happens instantly.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/register"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-shadow"
              >
                Build a site in 30 seconds
              </Link>
              <Link
                href="/login"
                className="px-6 py-3 rounded-xl border border-white/15 text-slate-200 hover:text-white hover:border-white transition-colors"
              >
                Watch product tour
              </Link>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-sm"
                >
                  <div className="text-3xl font-semibold tracking-tight">{stat.value}</div>
                  <p className="text-sm text-slate-400 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="features"
            className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/5 p-1"
          >
            <div className="rounded-[28px] bg-slate-950/70 p-10 space-y-8 backdrop-blur">
              <div className="flex flex-col md:flex-row gap-10">
                <div className="flex-1 space-y-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-blue-300">CONVERSATIONAL BUILDER</p>
                  <h2 className="text-3xl font-semibold">
                    A design studio that listens, rewrites and deploys in real time.
                  </h2>
                  <p className="text-slate-300">
                    Preview updated sections instantly, ask the AI for on-brand copy, and publish to a live link in a
                    single click. NovaSites uses Google Gemini to craft responsive HTML/CSS/JS you can ship today.
                  </p>
                </div>
                <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="rounded-2xl bg-slate-900/60 p-4 h-[260px] flex flex-col justify-between">
                    <div>
                      <div className="text-sm text-blue-300 mb-1">Prompt</div>
                      <p className="text-base text-slate-200">
                        “Design a launch page for a boutique coffee brand, use warm neutrals, highlight story + menu.”
                      </p>
                    </div>
                    <div className="text-right text-sm text-emerald-400">Site ready in 31 seconds ☕️</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="workflow" className="mt-24">
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-sm text-slate-400 mb-2">0{index + 1}</div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing" className="mt-28 rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <p className="text-sm text-slate-400 uppercase tracking-[0.3em] mb-4">Access Today</p>
            <h3 className="text-3xl font-semibold mb-4">Free while in beta.</h3>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8">
              Unlimited generations, live preview, collaborative chat editing, and shareable publish links. Upgrade to
              NovaSites Pro later for team workspaces and custom domains.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold"
            >
              Claim your workspace
              <span className="text-lg">→</span>
            </Link>
          </section>
        </main>

        <footer className="border-t border-white/5 py-10 text-center text-sm text-slate-500">
          Built with ❤️, Gemini AI, and too many coffees. © {new Date().getFullYear()} NovaSites.
        </footer>
      </div>
    </div>
  );
}
