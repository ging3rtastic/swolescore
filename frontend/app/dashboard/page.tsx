// app/dashboard/page.tsx
import Link from "next/link";

const mockUser = {
  username: "SwoleKing42",
  xp: 1650,
  rank: "Gym Rat",
  rankEmoji: "🐀",
  currentStreak: 7,
  totalWorkouts: 33,
  nextRank: "Iron Addict",
  nextRankXP: 2500,
  todayCheckedIn: false,
};

export default function Dashboard() {
  const progressPercentage = ((mockUser.xp - 1500) / (2500 - 1500)) * 100;

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Mobile Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 py-4 sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm text-slate-400">Welcome back,</div>
            <div className="text-xl font-bold">{mockUser.username}</div>
          </div>
          <div className="avatar placeholder">
            <div className="bg-emerald-600 text-white rounded-full w-12">
              <span className="text-lg font-bold">{mockUser.username[0]}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Current Rank Card - Full Width */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl">
          <div className="text-center mb-4">
            <div className="text-7xl mb-3">{mockUser.rankEmoji}</div>
            <h2 className="text-3xl font-bold mb-1">{mockUser.rank}</h2>
            <div className="text-emerald-400 text-xl font-semibold">
              {mockUser.xp.toLocaleString()} XP
            </div>
          </div>

          {/* Progress to Next Rank */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Next: {mockUser.nextRank}</span>
              <span className="text-white font-semibold">
                {mockUser.nextRankXP - mockUser.xp} XP
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full transition-all"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Check-In Button - HUGE & Thumb-Friendly */}
        {!mockUser.todayCheckedIn ? (
          <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 active:scale-95 text-white font-bold py-8 rounded-3xl shadow-2xl shadow-emerald-500/40 transition-all">
            <div className="text-3xl mb-2">✓</div>
            <div className="text-2xl">Check In Now</div>
            <div className="text-lg font-normal mt-2 opacity-90">
              +50 XP{" "}
              {mockUser.currentStreak >= 7
                ? "+ 50 streak bonus!"
                : mockUser.currentStreak >= 3
                  ? "+ 20 streak bonus!"
                  : ""}
            </div>
          </button>
        ) : (
          <div className="w-full bg-slate-200 text-slate-600 font-bold py-8 rounded-3xl text-center">
            <div className="text-3xl mb-2">✓</div>
            <div className="text-2xl">Already Checked In!</div>
            <div className="text-lg font-normal mt-2">Come back tomorrow</div>
          </div>
        )}

        {/* Quick Stats - Horizontal Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-3xl mb-1">🔥</div>
            <div className="text-2xl font-bold text-slate-900">
              {mockUser.currentStreak}
            </div>
            <div className="text-xs text-slate-500 mt-1">Day Streak</div>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-3xl mb-1">💪</div>
            <div className="text-2xl font-bold text-slate-900">
              {mockUser.totalWorkouts}
            </div>
            <div className="text-xs text-slate-500 mt-1">Workouts</div>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-3xl mb-1">⚡</div>
            <div className="text-2xl font-bold text-slate-900">
              {mockUser.xp}
            </div>
            <div className="text-xs text-slate-500 mt-1">Total XP</div>
          </div>
        </div>

        {/* Streak Motivator */}
        {mockUser.currentStreak >= 3 && (
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🔥</div>
              <div>
                <div className="font-bold text-lg">
                  {mockUser.currentStreak} Day Streak!
                </div>
                <div className="text-sm opacity-90">
                  {mockUser.currentStreak >= 7
                    ? "You're on fire! Keep it going!"
                    : `${7 - mockUser.currentStreak} more days to max streak bonus!`}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Activity - Mobile Optimized */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-lg text-slate-900 mb-4">
            Recent Check-Ins
          </h3>
          <div className="space-y-3">
            {[
              { date: "Today", xp: 70, streak: true },
              { date: "Yesterday", xp: 70, streak: true },
              { date: "2 days ago", xp: 70, streak: true },
              { date: "3 days ago", xp: 50, streak: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <span className="text-emerald-600 font-bold text-lg">
                      ✓
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      {item.date}
                    </div>
                    <div className="text-sm text-slate-500">
                      +{item.xp} XP{" "}
                      {item.streak && (
                        <span className="text-amber-600">🔥</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 3 Leaderboard Preview */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-900">Top Grinders</h3>
            <Link
              href="/leaderboard"
              className="text-sm text-emerald-600 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {[
              { rank: 1, name: "IronMike", xp: 8500, medal: "🥇" },
              { rank: 2, name: "GainzGoblin", xp: 7200, medal: "🥈" },
              { rank: 3, name: "You", xp: 1650, medal: "🥉", isYou: true },
            ].map((user, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-xl ${
                  user.isYou
                    ? "bg-emerald-50 border-2 border-emerald-300"
                    : "bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{user.medal}</div>
                  <div>
                    <div
                      className={`font-semibold ${user.isYou ? "text-emerald-700" : "text-slate-900"}`}
                    >
                      {user.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {user.xp.toLocaleString()} XP
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3 safe-area-inset-bottom">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-emerald-600"
          >
            <div className="text-2xl">🏠</div>
            <div className="text-xs font-semibold">Home</div>
          </Link>

          <Link
            href="/leaderboard"
            className="flex flex-col items-center gap-1 text-slate-400"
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
