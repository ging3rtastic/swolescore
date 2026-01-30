// app/profile/page.tsx
import Link from "next/link";

const mockUser = {
  username: "SwoleKing42",
  email: "swoleking@example.com",
  joinedDate: "December 2025",
  xp: 1650,
  rank: "Gym Rat",
  rankEmoji: "🐀",
  currentStreak: 7,
  longestStreak: 14,
  totalWorkouts: 33,
  totalDays: 45,
};

const achievements = [
  {
    emoji: "🎯",
    name: "First Check-In",
    unlocked: true,
    description: "Complete your first check-in",
  },
  {
    emoji: "🔥",
    name: "Week Warrior",
    unlocked: true,
    description: "Maintain a 7-day streak",
  },
  {
    emoji: "💯",
    name: "Century Club",
    unlocked: false,
    description: "Reach 100 total check-ins",
  },
  {
    emoji: "👑",
    name: "Consistency King",
    unlocked: false,
    description: "Maintain a 30-day streak",
  },
  {
    emoji: "⚡",
    name: "XP Hunter",
    unlocked: false,
    description: "Earn 5,000 total XP",
  },
  {
    emoji: "🏆",
    name: "Top 10",
    unlocked: false,
    description: "Reach top 10 on leaderboard",
  },
];

const checkInHistory = [
  {
    month: "January 2026",
    count: 23,
    days: [
      1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23,
      24, 26, 27,
    ],
  },
  {
    month: "December 2025",
    count: 10,
    days: [15, 16, 17, 18, 19, 22, 23, 24, 29, 30],
  },
];

export default function Profile() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/dashboard" className="text-2xl">
            ←
          </Link>
          <h1 className="text-2xl font-bold">Profile</h1>
          <Link href="/settings" className="text-xl">
            ⚙️
          </Link>
        </div>

        {/* Profile Header */}
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-4">
            {mockUser.username[0]}
          </div>
          <h2 className="text-2xl font-bold mb-1">{mockUser.username}</h2>
          <p className="text-slate-300 text-sm mb-4">
            Member since {mockUser.joinedDate}
          </p>

          {/* Current Rank Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
            <span className="text-3xl">{mockUser.rankEmoji}</span>
            <div className="text-left">
              <div className="text-xs text-slate-300">Current Rank</div>
              <div className="font-bold text-lg">{mockUser.rank}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Stats Overview */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Your Stats</h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 rounded-2xl p-4 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-3xl font-bold text-emerald-600">
                {mockUser.xp}
              </div>
              <div className="text-sm text-slate-600 mt-1">Total XP</div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 text-center">
              <div className="text-3xl mb-2">💪</div>
              <div className="text-3xl font-bold text-blue-600">
                {mockUser.totalWorkouts}
              </div>
              <div className="text-sm text-slate-600 mt-1">Total Workouts</div>
            </div>

            <div className="bg-orange-50 rounded-2xl p-4 text-center">
              <div className="text-3xl mb-2">🔥</div>
              <div className="text-3xl font-bold text-orange-600">
                {mockUser.currentStreak}
              </div>
              <div className="text-sm text-slate-600 mt-1">Current Streak</div>
            </div>

            <div className="bg-purple-50 rounded-2xl p-4 text-center">
              <div className="text-3xl mb-2">🏅</div>
              <div className="text-3xl font-bold text-purple-600">
                {mockUser.longestStreak}
              </div>
              <div className="text-sm text-slate-600 mt-1">Best Streak</div>
            </div>
          </div>

          {/* Additional Stats */}
          <div className="mt-6 pt-6 border-t border-slate-200 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Total Days Active</span>
              <span className="font-bold text-slate-900">
                {mockUser.totalDays} days
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Consistency Rate</span>
              <span className="font-bold text-emerald-600">
                {Math.round(
                  (mockUser.totalWorkouts / mockUser.totalDays) * 100,
                )}
                %
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Average XP/Day</span>
              <span className="font-bold text-slate-900">
                {Math.round(mockUser.xp / mockUser.totalDays)} XP
              </span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-900">Achievements</h3>
            <span className="text-sm text-slate-500">
              {achievements.filter((a) => a.unlocked).length}/
              {achievements.length}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, i) => (
              <div
                key={i}
                className={`rounded-2xl p-4 text-center transition ${
                  achievement.unlocked
                    ? "bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200"
                    : "bg-slate-50 opacity-50"
                }`}
              >
                <div
                  className={`text-4xl mb-2 ${achievement.unlocked ? "" : "grayscale"}`}
                >
                  {achievement.emoji}
                </div>
                <div className="text-xs font-semibold text-slate-700 leading-tight">
                  {achievement.name}
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-3 text-emerald-600 hover:bg-emerald-50 rounded-xl font-medium text-sm transition">
            View All Achievements
          </button>
        </div>

        {/* Check-In Calendar */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-bold text-lg text-slate-900 mb-4">
            Check-In History
          </h3>

          {checkInHistory.map((month, idx) => (
            <div key={idx} className="mb-6 last:mb-0">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-slate-700">{month.month}</h4>
                <span className="text-sm text-slate-500">
                  {month.count} check-ins
                </span>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1;
                  const isCheckedIn = month.days.includes(day);
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                        isCheckedIn
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Account Actions */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <Link
            href="/settings/account"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 active:bg-slate-100 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">👤</span>
              <span className="font-medium text-slate-900">
                Account Settings
              </span>
            </div>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/settings/notifications"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 active:bg-slate-100 transition border-t border-slate-100"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔔</span>
              <span className="font-medium text-slate-900">Notifications</span>
            </div>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/settings/privacy"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 active:bg-slate-100 transition border-t border-slate-100"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔒</span>
              <span className="font-medium text-slate-900">Privacy</span>
            </div>
            <span className="text-slate-400">→</span>
          </Link>
        </div>

        {/* Share Profile */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">Share Your Progress</h3>
              <p className="text-emerald-50 text-sm">Show off your rank!</p>
            </div>
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition">
              Share
            </button>
          </div>
        </div>

        {/* Logout */}
        <button className="w-full bg-white border-2 border-red-200 text-red-600 hover:bg-red-50 rounded-2xl py-4 font-bold transition">
          Log Out
        </button>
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
            className="flex flex-col items-center gap-1 text-emerald-600"
          >
            <div className="text-2xl">👤</div>
            <div className="text-xs font-semibold">Profile</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
