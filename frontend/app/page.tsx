// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-emerald-300">
              Level up your gym game
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="text-white">Swole</span>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Score
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-4 max-w-3xl mx-auto font-light">
            Turn gym consistency into a competitive sport.
          </p>
          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
            Check in daily, earn XP, climb ranks from{" "}
            <span className="text-emerald-400 font-semibold">Couch Potato</span>{" "}
            to <span className="text-cyan-400 font-semibold">Gym Legend</span>.
            No reps to log, just pure grind tracking.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                Start Grinding
                <span className="ml-2">→</span>
              </button>
            </Link>
            <Link href="#ranks">
              <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl text-lg border border-white/10 backdrop-blur-sm transition-all">
                View Ranks
              </button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-400 mb-1">10</div>
              <div className="text-sm text-slate-400 uppercase tracking-wider">
                Ranks
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-400 mb-1">50+</div>
              <div className="text-sm text-slate-400 uppercase tracking-wider">
                XP/Day
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-1">∞</div>
              <div className="text-sm text-slate-400 uppercase tracking-wider">
                Motivation
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div id="how" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
              Simple as hell
            </h2>
            <p className="text-lg text-slate-600">Three steps to gym glory</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 text-3xl">
                ✓
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                1. Check In
              </h3>
              <p className="text-slate-600 text-lg">
                Hit the gym? Tap the button. That's it. No workout logging, no
                rep counting.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 text-3xl">
                ⚡
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                2. Earn XP
              </h3>
              <p className="text-slate-600 text-lg">
                Gain 50 XP per check-in. Build streaks for bonus XP. Watch your
                rank climb.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 text-3xl">
                🏆
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                3. Flex Rank
              </h3>
              <p className="text-slate-600 text-lg">
                Climb the leaderboard. Show off your rank. Become a Gym Legend.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ranks Preview */}
      <div
        id="ranks"
        className="py-24 bg-gradient-to-br from-slate-900 to-slate-800"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              The Grind Ladder
            </h2>
            <p className="text-lg text-slate-300">From potato to legend</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                name: "Couch Potato",
                emoji: "🥔",
                xp: "0-200",
                color: "from-slate-600 to-slate-700",
              },
              {
                name: "Gym Newbie",
                emoji: "🐣",
                xp: "200-500",
                color: "from-amber-600 to-orange-600",
              },
              {
                name: "Weekend Warrior",
                emoji: "⚔️",
                xp: "500-900",
                color: "from-blue-600 to-indigo-600",
              },
              {
                name: "Gym Rat",
                emoji: "🐀",
                xp: "1500-2500",
                color: "from-purple-600 to-pink-600",
              },
              {
                name: "Gym Legend",
                emoji: "⚡",
                xp: "10000+",
                color: "from-yellow-500 to-amber-500",
              },
            ].map((rank, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition"
              >
                <div
                  className={`text-6xl mb-4 bg-gradient-to-br ${rank.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto`}
                >
                  {rank.emoji}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {rank.name}
                </h3>
                <p className="text-sm text-slate-400">{rank.xp} XP</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-400 mb-6">
              ...and 5 more ranks to discover
            </p>
            <Link href="/register">
              <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 backdrop-blur-sm transition">
                See All Ranks →
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-32 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Ready to rank up?
          </h2>
          <p className="text-xl text-emerald-50 mb-10">
            Join the grind. Track your consistency. Flex your rank.
          </p>
          <Link href="/register">
            <button className="px-10 py-5 bg-white text-teal-600 hover:bg-slate-100 font-bold rounded-xl text-xl transition-all transform hover:scale-105 shadow-xl">
              Create Free Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
