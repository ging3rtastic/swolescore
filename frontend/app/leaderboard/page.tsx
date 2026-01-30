// app/leaderboard/page.tsx
import Link from "next/link";

const leaderboardData = [
  {
    rank: 1,
    username: "IronMike",
    xp: 8500,
    tier: "Swole Patrol",
    emoji: "🚨",
    streak: 45,
  },
  {
    rank: 2,
    username: "GainzGoblin",
    xp: 7200,
    tier: "Swole Patrol",
    emoji: "🚨",
    streak: 38,
  },
  {
    rank: 3,
    username: "BeastModeBarb",
    xp: 5800,
    tier: "Beast Mode",
    emoji: "👹",
    streak: 29,
  },
  {
    rank: 4,
    username: "SwoleKing42",
    xp: 1650,
    tier: "Gym Rat",
    emoji: "🐀",
    streak: 7,
    isYou: true,
  },
  {
    rank: 5,
    username: "LiftLegend",
    xp: 4200,
    tier: "Gains Goblin",
    emoji: "👺",
    streak: 21,
  },
  {
    rank: 6,
    username: "ProteinPrincess",
    xp: 3800,
    tier: "Gains Goblin",
    emoji: "👺",
    streak: 18,
  },
  {
    rank: 7,
    username: "SquatKing",
    xp: 2900,
    tier: "Iron Addict",
    emoji: "🔗",
    streak: 14,
  },
  {
    rank: 8,
    username: "CardioQueen",
    xp: 2100,
    tier: "Gym Rat",
    emoji: "🐀",
    streak: 11,
  },
  {
    rank: 9,
    username: "BenchBro",
    xp: 1800,
    tier: "Gym Rat",
    emoji: "🐀",
    streak: 9,
  },
  {
    rank: 10,
    username: "DeadliftDan",
    xp: 1500,
    tier: "Gym Rat",
    emoji: "🐀",
    streak: 8,
  },
  {
    rank: 11,
    username: "CurlCarl",
    xp: 1200,
    tier: "Gym Regular",
    emoji: "🏋️",
    streak: 6,
  },
  {
    rank: 12,
    username: "PlankPete",
    xp: 950,
    tier: "Weekend Warrior",
    emoji: "⚔️",
    streak: 5,
  },
];

const currentUser = leaderboardData.find((u) => u.isYou);

export default function Leaderboard() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 py-6 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <Link href="/dashboard" className="text-2xl">
            ←
          </Link>
          <h1 className="text-2xl font-bold">Leaderboard</h1>
          <div className="w-8"></div> {/* Spacer */}
        </div>

        {/* Your Rank Banner */}
        {currentUser && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{currentUser.emoji}</div>
                <div>
                  <div className="text-sm text-slate-300">Your Rank</div>
                  <div className="text-xl font-bold">#{currentUser.rank}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-300">XP</div>
                <div className="text-xl font-bold text-emerald-400">
                  {currentUser.xp.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Podium - Top 3 */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border-2 border-amber-200">
          <h2 className="text-center text-lg font-bold text-slate-900 mb-6">
            🏆 Top Grinders
          </h2>

          {/* Podium Visual */}
          <div className="flex items-end justify-center gap-2 mb-6">
            {/* 2nd Place */}
            <div className="flex-1 text-center">
              <div className="text-4xl mb-2">🥈</div>
              <div className="bg-slate-300 rounded-t-2xl p-4 h-32 flex flex-col justify-end">
                <div className="font-bold text-slate-900">
                  {leaderboardData[1].username}
                </div>
                <div className="text-sm text-slate-600">
                  {leaderboardData[1].xp.toLocaleString()} XP
                </div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="flex-1 text-center">
              <div className="text-5xl mb-2">🥇</div>
              <div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-t-2xl p-4 h-40 flex flex-col justify-end shadow-lg">
                <div className="font-bold text-white text-lg">
                  {leaderboardData[0].username}
                </div>
                <div className="text-sm text-amber-100">
                  {leaderboardData[0].xp.toLocaleString()} XP
                </div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="flex-1 text-center">
              <div className="text-3xl mb-2">🥉</div>
              <div className="bg-orange-700 rounded-t-2xl p-4 h-24 flex flex-col justify-end">
                <div className="font-bold text-white text-sm">
                  {leaderboardData[2].username}
                </div>
                <div className="text-xs text-orange-100">
                  {leaderboardData[2].xp.toLocaleString()} XP
                </div>
              </div>
            </div>
          </div>

          {/* Top 3 Details */}
          <div className="space-y-2">
            {leaderboardData.slice(0, 3).map((user, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">
                      {user.username}
                    </div>
                    <div className="text-xs text-slate-500">
                      {user.tier} • {user.streak} day streak
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">
                    {user.xp.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-500">XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Rankings */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="font-bold text-slate-900">All Rankings</h3>
          </div>

          <div className="divide-y divide-slate-100">
            {leaderboardData.map((user, i) => (
              <div
                key={i}
                className={`px-4 py-4 flex items-center justify-between transition-colors ${
                  user.isYou
                    ? "bg-emerald-50 border-l-4 border-emerald-500"
                    : "hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Rank Number */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      user.rank <= 3
                        ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white"
                        : user.isYou
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {user.rank}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{user.emoji}</span>
                      <span
                        className={`font-semibold truncate ${
                          user.isYou ? "text-emerald-700" : "text-slate-900"
                        }`}
                      >
                        {user.username}{" "}
                        {user.isYou && <span className="text-xs">(You)</span>}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {user.tier} • {user.streak}🔥
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <div
                      className={`font-bold ${user.isYou ? "text-emerald-600" : "text-slate-900"}`}
                    >
                      {user.xp.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-500">XP</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Card */}
        {currentUser && currentUser.rank > 3 && (
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
            <div className="text-3xl mb-3">💪</div>
            <h3 className="font-bold text-lg mb-2">Keep Grinding!</h3>
            <p className="text-emerald-50 text-sm">
              You're rank #{currentUser.rank}! Just{" "}
              {leaderboardData[currentUser.rank - 2].xp - currentUser.xp} XP to
              catch{" "}
              <span className="font-bold">
                {leaderboardData[currentUser.rank - 2].username}
              </span>
              .
            </p>
          </div>
        )}

        {/* Info Card */}
        <div className="bg-slate-100 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="text-2xl">ℹ️</div>
            <div className="text-sm text-slate-600">
              <p className="mb-2">
                <strong>How rankings work:</strong>
              </p>
              <ul className="space-y-1 text-xs">
                <li>• Check in daily to earn 50 XP</li>
                <li>• Build streaks for bonus XP</li>
                <li>• Higher XP = higher rank</li>
                <li>• Rankings update in real-time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3 safe-area-inset-bottom">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <div className="text-2xl">🏠</div>
            <div className="text-xs font-semibold">Home</div>
          </Link>

          <Link
            href="/leaderboard"
            className="flex flex-col items-center gap-1 text-emerald-600"
          >
            <div className="text-2xl">🏆</div>
            <div className="text-xs font-semibold">Ranks</div>
          </Link>

          <Link
            href="/stats"
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <div className="text-2xl">📊</div>
            <div className="text-xs font-semibold">Stats</div>
          </Link>

          <Link
            href="/profile"
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <div className="text-2xl">👤</div>
            <div className="text-xs font-semibold">Profile</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
