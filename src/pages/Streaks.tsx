import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/mock";
import { HabitWithStreak } from "../api/types";
import { Flame, IconCrown, Snowflake } from "../components/Icons";
import { SparkMascot } from "../components/Spark";

export function StreaksPage() {
  const [habits, setHabits] = useState<HabitWithStreak[]>([]);
  const nav = useNavigate();

  useEffect(() => {
    api.listHabits().then(setHabits);
  }, []);

  const sorted = [...habits].sort((a, b) => {
    if (a.streak.streak_at_risk !== b.streak.streak_at_risk) return a.streak.streak_at_risk ? -1 : 1;
    return b.streak.current_streak - a.streak.current_streak;
  });

  const champion = sorted.find((h) => !h.streak.streak_at_risk) ?? sorted[0];

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div className="display" style={{ fontSize: 32 }}>Streaks</div>
          <div className="muted">Your leaderboard of consistency</div>
        </div>
        <SparkMascot mood="celebrating" size={88} />
      </div>

      {champion && (
        <div
          className="card noise"
          style={{
            padding: 28,
            background: "linear-gradient(135deg, rgba(255,179,71,.25), rgba(255,77,46,.15)), var(--surface)",
            border: "2px solid rgba(255,179,71,.4)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 22,
              background: "linear-gradient(150deg, #FFB347, #FF4D2E)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--shadow-glow-coral)",
            }}
          >
            <IconCrown size={42} color="white" />
          </div>
          <div style={{ flex: 1, minWidth: 160 }}>
            <div className="muted" style={{ textTransform: "uppercase", fontSize: 11, letterSpacing: ".08em", fontWeight: 700 }}>
              Top streak
            </div>
            <div className="display" style={{ fontSize: 26, marginTop: 4 }}>{champion.title}</div>
            <div className="num display fire-text" style={{ fontSize: 44, fontWeight: 700, marginTop: 8 }}>
              {champion.streak.current_streak}
              <span style={{ fontSize: 14, color: "var(--ink-3)", marginLeft: 8, fontFamily: "var(--ui)" }}>days</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {sorted.map((h, rank) => (
          <div
            key={h.id}
            onClick={() => nav(`/habits/${h.id}`)}
            className={`card noise ${h.streak.streak_at_risk ? "halo-amber" : ""}`}
            style={{
              padding: 18,
              display: "flex",
              alignItems: "center",
              gap: 16,
              cursor: "pointer",
              borderLeft: `4px solid ${h.color ?? "#FF7A59"}`,
            }}
          >
            <div
              className="num"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: rank === 0 ? "linear-gradient(150deg, #FFB347, #FF4D2E)" : "var(--surface-2)",
                color: rank === 0 ? "white" : "var(--ink-2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              {rank + 1}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 16 }}>
                {h.emoji && <span style={{ marginRight: 6 }}>{h.emoji}</span>}
                {h.title}
              </div>
              <div className="muted" style={{ marginTop: 2 }}>
                Best: {h.streak.longest_streak} days
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {h.streak.freeze_tokens > 0 && (
                <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--ink-3)", fontSize: 12 }}>
                  <Snowflake size={14} /> {h.streak.freeze_tokens}
                </span>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Flame size={22} intense={h.streak.streak_at_risk} />
                <span className="num display fire-text" style={{ fontSize: 22, fontWeight: 700 }}>
                  {h.streak.current_streak}
                </span>
              </div>
            </div>
          </div>
        ))}
        {sorted.length === 0 && (
          <div className="card" style={{ padding: 40, textAlign: "center" }}>
            <SparkMascot mood="sleepy" size={100} />
            <div className="display" style={{ fontSize: 18, marginTop: 8 }}>
              No streaks yet — plant a habit first.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
