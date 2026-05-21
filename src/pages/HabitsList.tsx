import { useEffect, useState } from "react";
import * as api from "../api/mock";
import { Frequency, HabitWithStreak } from "../api/types";
import { HabitCard } from "../components/HabitCard";
import { Flame, IconPlus, IconX } from "../components/Icons";
import { SparkMascot } from "../components/Spark";

type Filter = "all" | "at-risk" | "today";

const DAY_LABELS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const COLORS = ["#FF7A59", "#B388FF", "#34D399", "#FBBF24", "#5EC2FF", "#FB7185"];
const EMOJIS = ["🧘", "📚", "💪", "📓", "🥗", "💧", "🌱", "🎯", "🎨", "🎸"];

export function HabitsListPage() {
  const [habits, setHabits] = useState<HabitWithStreak[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const [showCreate, setShowCreate] = useState(false);

  const refresh = () => {
    setLoading(true);
    api.listHabits().then((h) => {
      setHabits(h);
      setLoading(false);
    });
  };
  useEffect(refresh, []);

  const todayDow = (new Date().getDay() + 6) % 7;
  const filtered = habits.filter((h) => {
    if (filter === "at-risk") return h.streak.streak_at_risk;
    if (filter === "today") {
      if (h.frequency === "daily") return true;
      if (h.frequency === "weekdays") return todayDow < 5;
      return (h.custom_days ?? []).includes(todayDow);
    }
    return true;
  });

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="display" style={{ fontSize: 32, color: "var(--ink)" }}>Your habits</div>
          <div className="muted">{habits.length} active</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <IconPlus size={16} /> New habit
        </button>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {(["all", "today", "at-risk"] as Filter[]).map((f) => (
          <button
            key={f}
            className={`chip`}
            onClick={() => setFilter(f)}
            style={{
              cursor: "pointer",
              background: filter === f ? "linear-gradient(180deg, #FF8C70, var(--coral))" : "var(--surface-2)",
              color: filter === f ? "white" : "var(--ink-2)",
              borderColor: filter === f ? "transparent" : "var(--line)",
              padding: "8px 14px",
              textTransform: "capitalize",
            }}
          >
            {f === "at-risk" ? "At risk" : f}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ color: "var(--ink-3)" }}>Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
          <SparkMascot mood="sleepy" size={120} />
          <div className="display" style={{ fontSize: 20 }}>Nothing here yet</div>
          <div className="muted" style={{ maxWidth: 320 }}>
            {filter === "all" ? "Plant your first habit." : "No habits match this filter."}
          </div>
          {filter === "all" && (
            <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
              <IconPlus size={16} /> Plant a habit
            </button>
          )}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {filtered.map((h, i) => (
            <HabitCard key={h.id} data={h} onChanged={refresh} size={i % 3 === 0 ? "tall" : "md"} />
          ))}
        </div>
      )}

      {showCreate && <CreateHabitModal onClose={() => setShowCreate(false)} onCreated={refresh} />}
    </div>
  );
}

function CreateHabitModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("daily");
  const [customDays, setCustomDays] = useState<number[]>([0, 2, 4]);
  const [color, setColor] = useState(COLORS[0]);
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [busy, setBusy] = useState(false);

  const toggleDay = (d: number) => {
    setCustomDays((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d].sort()));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setBusy(true);
    try {
      await api.createHabit({
        title: title.trim(),
        description: description.trim() || undefined,
        frequency,
        custom_days: frequency === "custom" ? customDays : undefined,
        color,
        emoji,
      });
      onCreated();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="display" style={{ fontSize: 22 }}>New habit</div>
          <button type="button" onClick={onClose} className="btn btn-ghost" style={{ padding: 8 }}>
            <IconX size={16} />
          </button>
        </div>

        {/* Preview */}
        <div
          className="card noise"
          style={{
            padding: 16,
            borderTop: `4px solid ${color}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div style={{ fontSize: 28 }}>{emoji}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="display" style={{ fontSize: 17 }}>{title || "Habit title"}</div>
            <div className="muted">{description || "Description appears here"}</div>
          </div>
          <Flame size={28} />
        </div>

        <div className="field">
          <label className="field-label">Title</label>
          <input
            className="input"
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Drink water, Read, Meditate…"
            autoFocus
          />
        </div>

        <div className="field">
          <label className="field-label">Description (optional)</label>
          <textarea
            className="input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Why this habit matters to you"
          />
        </div>

        <div className="field">
          <label className="field-label">Frequency</label>
          <div style={{ display: "flex", gap: 8 }}>
            {(["daily", "weekdays", "custom"] as Frequency[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFrequency(f)}
                className="chip"
                style={{
                  background: frequency === f ? "linear-gradient(180deg, #FF8C70, var(--coral))" : "var(--surface-2)",
                  color: frequency === f ? "white" : "var(--ink-2)",
                  borderColor: frequency === f ? "transparent" : "var(--line)",
                  cursor: "pointer",
                  padding: "8px 14px",
                  textTransform: "capitalize",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {frequency === "custom" && (
          <div className="field">
            <label className="field-label">Days</label>
            <div style={{ display: "flex", gap: 6 }}>
              {DAY_LABELS.map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`day-toggle ${customDays.includes(idx) ? "on" : ""}`}
                  onClick={() => toggleDay(idx)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="field">
          <label className="field-label">Color</label>
          <div style={{ display: "flex", gap: 8 }}>
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: c,
                  border: color === c ? "3px solid var(--ink)" : "3px solid transparent",
                  cursor: "pointer",
                  boxShadow: "var(--shadow-sm)",
                }}
              />
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field-label">Emoji</label>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setEmoji(em)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: emoji === em ? "var(--coral-soft)" : "var(--surface-2)",
                  border: emoji === em ? "2px solid var(--coral)" : "1px solid var(--line)",
                  cursor: "pointer",
                  fontSize: 18,
                }}
              >
                {em}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 6 }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={busy || !title.trim()}>
            {busy ? "..." : "Create habit"}
          </button>
        </div>
      </form>
    </div>
  );
}
