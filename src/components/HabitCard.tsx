import { useNavigate } from "react-router-dom";
import { HabitWithStreak } from "../api/types";
import { CheckInButton, MiniStrip, StreakStat } from "./Primitives";
import * as api from "../api/mock";

interface Props {
  data: HabitWithStreak;
  onChanged?: () => void;
  size?: "md" | "tall";
}

const freqLabel = (h: HabitWithStreak) => {
  if (h.frequency === "daily") return "Daily";
  if (h.frequency === "weekdays") return "Weekdays";
  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  return (h.custom_days ?? []).map((d) => days[d]).join(" ") || "Custom";
};

export function HabitCard({ data, onChanged, size = "md" }: Props) {
  const nav = useNavigate();
  const tall = size === "tall";
  // Derive "done today" from streak — last_completed_date matches today's local date
  const todayStr = new Date().toISOString().slice(0, 10);
  const done = data.streak.last_completed_date === todayStr;
  const strip: Array<"done" | "miss" | "freeze" | "today" | "off"> = Array(7).fill(done ? "done" : "today");
  const freezeUsedToday = false;
  const atRisk = data.streak.streak_at_risk;
  const color = data.color ?? "#FF7A59";

  const handleCheckIn = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.checkIn(data.id);
      onChanged?.();
    } catch {}
  };

  return (
    <div
      onClick={() => nav(`/habits/${data.id}`)}
      className={`card noise ${atRisk ? "halo-amber" : ""} ${freezeUsedToday ? "icy" : ""}`}
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "relative",
        minHeight: tall ? 220 : 170,
        borderTop: `4px solid ${color}`,
        cursor: "pointer",
        transition: "transform .2s, box-shadow .2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ minWidth: 0 }}>
          <div className="display" style={{ fontSize: 19, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6 }}>
            {data.emoji && <span style={{ fontSize: 20 }}>{data.emoji}</span>}
            {data.title}
          </div>
          <div className="chip" style={{ marginTop: 8, padding: "4px 10px", fontSize: 11 }}>
            {freqLabel(data)}
          </div>
        </div>
        <StreakStat count={data.streak.current_streak} intense={atRisk} size={28} label="" />
      </div>

      {atRisk && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "var(--warning)",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--warning)",
              boxShadow: "0 0 0 4px rgba(251,191,36,.2)",
            }}
          />
          At risk · check in tonight
        </div>
      )}

      <div style={{ flex: 1 }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <MiniStrip days={strip} />
        <CheckInButton done={done} size={40} onClick={() => handleCheckIn({ stopPropagation: () => {} } as any)} />
      </div>
    </div>
  );
}
