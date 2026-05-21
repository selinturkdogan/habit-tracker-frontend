import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/mock";
import { DashboardData } from "../api/types";
import { useAuth } from "../auth/AuthContext";
import { CompletionRing, LiquidCheck, SkeletonRect, StreakStat } from "../components/Primitives";
import { SparkMascot } from "../components/Spark";
import { Flame, IconChevronRight, IconSparkles } from "../components/Icons";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const niceDate = () =>
  new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

export function DashboardPage() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = () => {
    setLoading(true);
    api.getDashboard().then((d) => {
      setData(d);
      setLoading(false);
    });
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleCheckIn = async (habitId: string) => {
    try {
      await api.checkIn(habitId);
      refresh();
    } catch {}
  };

  const totalActive = data?.habits_today.length ?? 0;
  const doneCount = data?.habits_today.filter((h) => h.checked_today).length ?? 0;
  const atRiskCount = data?.habits_today.filter((h) => h.streak.streak_at_risk).length ?? 0;
  const bestStreak = Math.max(0, ...(data?.habits_today.map((h) => h.streak.current_streak) ?? [0]));

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      {/* Greeting */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div className="display" style={{ fontSize: 36, color: "var(--ink)" }}>
            {greeting()}{user?.email ? `, ${user.email.split("@")[0]}` : ""} <span style={{ fontSize: 26 }}>✨</span>
          </div>
          <div style={{ color: "var(--ink-3)", fontSize: 14, marginTop: 4 }}>
            {niceDate()} · {totalActive === 0 ? "No habits today" : `${totalActive - doneCount} habits waiting for you`}
          </div>
        </div>
        <SparkMascot mood={atRiskCount > 0 ? "worried" : doneCount === totalActive && totalActive > 0 ? "celebrating" : "happy"} size={88} />
      </div>

      {/* Hero ring + stats */}
      <div className="card noise" style={{ padding: 32, display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
        {loading ? (
          <SkeletonRect w={220} h={220} r={110} />
        ) : (
          <CompletionRing value={data?.completion_rate ?? 0} size={220} label="today" sublabel={`${doneCount} of ${totalActive}`} />
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minWidth: 220 }}>
          <StatRow icon={<Flame size={22} />} value={bestStreak} label="best active streak" />
          <StatRow icon={<IconSparkles size={20} color="var(--ice-1)" />} value={totalActive} label="habits today" />
          <StatRow
            icon={
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: atRiskCount > 0 ? "var(--warning)" : "var(--success)",
                  display: "inline-block",
                  boxShadow: atRiskCount > 0 ? "0 0 0 4px rgba(251,191,36,.2)" : "0 0 0 4px rgba(52,211,153,.2)",
                }}
              />
            }
            value={atRiskCount}
            label="at risk"
          />
        </div>
      </div>

      {/* Today's habits */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div className="display" style={{ fontSize: 22, color: "var(--ink)" }}>Today</div>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => nav("/habits")}>
            See all <IconChevronRight size={14} />
          </button>
        </div>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <SkeletonRect h={70} />
            <SkeletonRect h={70} />
            <SkeletonRect h={70} />
          </div>
        ) : data?.habits_today.length === 0 ? (
          <EmptyState onCreate={() => nav("/habits")} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {data!.habits_today.map((item) => (
              <div
                key={item.habit.id}
                onClick={() => nav(`/habits/${item.habit.id}`)}
                className={`card noise ${item.streak.streak_at_risk && !item.checked_today ? "halo-amber" : ""}`}
                style={{
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  cursor: "pointer",
                  borderLeft: `4px solid ${item.habit.color ?? "#FF7A59"}`,
                }}
              >
                <LiquidCheck
                  filled={item.checked_today}
                  size={52}
                  onClick={() => !item.checked_today && handleCheckIn(item.habit.id)}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 16, color: "var(--ink)" }}>
                    {item.habit.emoji && <span style={{ marginRight: 6 }}>{item.habit.emoji}</span>}
                    {item.habit.title}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>
                    {item.checked_today
                      ? "Done · see you tomorrow ☕"
                      : item.streak.streak_at_risk
                      ? "Streak ends tonight — check in!"
                      : "Tap to check in"}
                  </div>
                </div>
                <StreakStat count={item.streak.current_streak} size={24} intense={item.streak.streak_at_risk} label="" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatRow({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: "var(--surface-2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div>
        <div className="num display" style={{ fontSize: 26, lineHeight: 1, color: "var(--ink)" }}>
          {value}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{label}</div>
      </div>
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div
      className="card"
      style={{
        padding: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        textAlign: "center",
      }}
    >
      <SparkMascot mood="sleepy" size={120} />
      <div className="display" style={{ fontSize: 20 }}>No habits scheduled today</div>
      <div style={{ color: "var(--ink-3)", fontSize: 13.5, maxWidth: 320 }}>
        Plant your first habit and Spark will start cheering you on.
      </div>
      <button className="btn btn-primary" onClick={onCreate}>
        Plant a habit
      </button>
    </div>
  );
}
