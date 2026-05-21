import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as api from "../api/mock";
import { HabitWithStreak, Reminder } from "../api/types";
import {
  CalendarHeatmap,
  CellStatus,
  FreezeChip,
  LiquidCheck,
  ReminderTimeChip,
  StreakStat,
  Toast,
} from "../components/Primitives";
import { Flame, IconArrowLeft, IconBell, IconPlus, IconTrash, Snowflake } from "../components/Icons";
import { SparkMascot } from "../components/Spark";

const niceDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "—";

export function HabitDetailPage() {
  const { id = "" } = useParams();
  const nav = useNavigate();
  const [habit, setHabit] = useState<HabitWithStreak | null>(null);
  const [reminder, setReminder] = useState<Reminder | null>(null);
  const [heatmap, setHeatmap] = useState<CellStatus[]>([]);
  const [toast, setToast] = useState<{ kind: "success" | "error" | "info"; title: string; body?: string } | null>(null);
  const [showReminderEditor, setShowReminderEditor] = useState(false);

  const refresh = async () => {
    try {
      const h = await api.getHabit(id);
      setHabit(h);
      api.getLast90DaysAsync(id).then(setHeatmap).catch(() => {});
      const r = await api.getReminder(id);
      setReminder(r);
    } catch {
      nav("/habits", { replace: true });
    }
  };

  useEffect(() => {
    refresh();
  }, [id]);

  const doneToday = habit?.streak.last_completed_date === new Date().toISOString().slice(0, 10);

  const handleCheckIn = async () => {
    try {
      await api.checkIn(id);
      setToast({ kind: "success", title: "Checked in!", body: "Streak +1 🔥" });
      refresh();
    } catch (err: any) {
      if (err?.status === 409) {
        setToast({ kind: "error", title: "Already checked in", body: "See you tomorrow!" });
      }
    }
    setTimeout(() => setToast(null), 4000);
  };

  const handleUseFreeze = async () => {
    try {
      await api.useFreeze(id);
      setToast({ kind: "info", title: "Streak frozen", body: "Spark stays warm under ice ❄" });
      refresh();
    } catch (err: any) {
      setToast({ kind: "error", title: "No freezes left" });
    }
    setTimeout(() => setToast(null), 4000);
  };

  const handleDelete = async () => {
    if (!confirm("Archive this habit? You can recreate it later.")) return;
    await api.deleteHabit(id);
    nav("/habits", { replace: true });
  };

  if (!habit) {
    return (
      <div className="page">
        <div style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  const color = habit.color ?? "#FF7A59";

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button className="btn btn-ghost" onClick={() => nav(-1)} style={{ padding: 8 }}>
          <IconArrowLeft size={18} />
        </button>
        <span className="muted">Habits</span>
      </div>

      {/* Hero */}
      <div
        className="card noise"
        style={{
          padding: 32,
          background: `linear-gradient(135deg, ${color}25, ${color}05), var(--surface)`,
          borderTop: `5px solid ${color}`,
          display: "flex",
          gap: 28,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 56 }}>{habit.emoji ?? "✨"}</div>
          <div>
            <div className="display" style={{ fontSize: 30, color: "var(--ink)" }}>
              {habit.title}
            </div>
            {habit.description && <div className="muted" style={{ marginTop: 4 }}>{habit.description}</div>}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexDirection: "column",
            padding: "0 16px",
          }}
        >
          <Flame size={48} intense={habit.streak.streak_at_risk} />
          <div className="num display fire-text" style={{ fontSize: 60, lineHeight: 1, fontWeight: 700 }}>
            {habit.streak.current_streak}
          </div>
          <div className="muted" style={{ fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase" }}>
            day streak
          </div>
        </div>
      </div>

      {/* Action row */}
      <div
        className="card"
        style={{
          padding: 24,
          display: "flex",
          alignItems: "center",
          gap: 18,
          flexWrap: "wrap",
        }}
      >
        <LiquidCheck filled={doneToday} size={72} onClick={!doneToday ? handleCheckIn : undefined} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>
            {doneToday ? "Done for today 🎉" : "Check in for today"}
          </div>
          <div className="muted" style={{ marginTop: 2 }}>
            {doneToday ? "See you tomorrow at the same time" : "Tap the circle to log your habit"}
          </div>
        </div>
        {habit.streak.streak_at_risk && habit.streak.freeze_tokens > 0 && !doneToday && (
          <button
            className="btn"
            style={{
              background: "linear-gradient(150deg, var(--ice-1) 0%, var(--ice-2) 100%)",
              color: "white",
              boxShadow: "var(--shadow-glow-ice)",
            }}
            onClick={handleUseFreeze}
          >
            <Snowflake size={16} /> Use freeze
          </button>
        )}
      </div>

      {/* Stat trio */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        <StatCard
          icon={<Flame size={28} />}
          number={habit.streak.current_streak}
          label="Current streak"
          sub={`Last: ${niceDate(habit.streak.last_completed_date)}`}
        />
        <StatCard
          icon={<span style={{ fontSize: 24 }}>🏆</span>}
          number={habit.streak.longest_streak}
          label="Longest streak"
          sub="Personal best"
        />
        <StatCard
          icon={<Snowflake size={26} />}
          number={habit.streak.freeze_tokens}
          label="Freezes left"
          sub="Resets weekly"
        />
      </div>

      {/* Heatmap */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 18 }}>
          <div className="display" style={{ fontSize: 18 }}>Last 90 days</div>
          <div style={{ display: "flex", gap: 12, fontSize: 11.5, color: "var(--ink-3)", flexWrap: "wrap" }}>
            <Legend color="linear-gradient(135deg,#58E5AB,#34D399)" label="Done" />
            <Legend color="linear-gradient(135deg,#5EC2FF,#B388FF)" label="Freeze" />
            <Legend color="var(--surface-2)" label="Miss" />
            <Legend color="transparent" dashed label="Off-day" />
          </div>
        </div>
        <div style={{ overflowX: "auto", paddingBottom: 4 }}>
          <CalendarHeatmap data={heatmap} cols={15} rows={6} cellSize={20} gap={6} />
        </div>
      </div>

      {/* Reminders */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconBell size={20} color="var(--coral)" />
            <div className="display" style={{ fontSize: 18 }}>Reminders</div>
          </div>
          <button className="btn btn-soft" onClick={() => setShowReminderEditor(true)}>
            {reminder ? "Edit" : "Add"}
          </button>
        </div>
        {reminder && reminder.enabled ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {reminder.times.map((t) => (
                <ReminderTimeChip key={t} time={t} />
              ))}
            </div>
            {reminder.message && (
              <div className="muted" style={{ fontStyle: "italic" }}>"{reminder.message}"</div>
            )}
          </div>
        ) : (
          <div className="muted">No reminders set — add one to never miss a check-in.</div>
        )}
      </div>

      {/* Danger */}
      <div className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 600 }}>Archive habit</div>
          <div className="muted" style={{ marginTop: 2 }}>Soft delete — your check-in history is preserved.</div>
        </div>
        <button className="btn btn-ghost" onClick={handleDelete} style={{ color: "var(--danger)" }}>
          <IconTrash size={16} /> Archive
        </button>
      </div>

      {showReminderEditor && (
        <ReminderEditor
          existing={reminder}
          onClose={() => setShowReminderEditor(false)}
          onSaved={() => {
            setShowReminderEditor(false);
            refresh();
          }}
          habitId={id}
        />
      )}

      {toast && (
        <div className="toast-stack">
          <Toast kind={toast.kind} title={toast.title} body={toast.body} />
        </div>
      )}

      {doneToday && (
        <div style={{ position: "fixed", bottom: 100, right: 30, pointerEvents: "none" }}>
          <SparkMascot mood="celebrating" size={100} />
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  number,
  label,
  sub,
}: {
  icon: React.ReactNode;
  number: number;
  label: string;
  sub: string;
}) {
  return (
    <div className="card noise" style={{ padding: 20, display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: "var(--surface-2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div>
        <div className="num display" style={{ fontSize: 28, lineHeight: 1 }}>{number}</div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", letterSpacing: ".04em", marginTop: 4 }}>{label}</div>
        <div style={{ fontSize: 11.5, color: "var(--ink-2)", marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}

function Legend({ color, label, dashed = false }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: 4,
          background: color,
          border: dashed ? "1.5px dashed var(--line)" : "0",
          display: "inline-block",
        }}
      />
      {label}
    </span>
  );
}

function ReminderEditor({
  habitId,
  existing,
  onSaved,
  onClose,
}: {
  habitId: string;
  existing: Reminder | null;
  onSaved: () => void;
  onClose: () => void;
}) {
  const [times, setTimes] = useState<string[]>(existing?.times ?? ["08:00"]);
  const [message, setMessage] = useState(existing?.message ?? "");
  const [enabled, setEnabled] = useState(existing?.enabled ?? true);
  const [newTime, setNewTime] = useState("09:00");
  const [busy, setBusy] = useState(false);

  const addTime = () => {
    if (!newTime || times.includes(newTime) || times.length >= 5) return;
    setTimes([...times, newTime].sort());
  };
  const removeTime = (t: string) => setTimes(times.filter((x) => x !== t));

  const save = async () => {
    setBusy(true);
    try {
      await api.setReminder(habitId, { times, message, enabled });
      onSaved();
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    setBusy(true);
    try {
      await api.deleteReminder(habitId);
      onSaved();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="display" style={{ fontSize: 22 }}>Reminders</div>

        <div className="field">
          <label className="field-label">Times</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {times.map((t) => (
              <ReminderTimeChip key={t} time={t} onDelete={() => removeTime(t)} />
            ))}
          </div>
          {times.length < 5 && (
            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              <input
                className="input"
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                style={{ maxWidth: 160 }}
              />
              <button type="button" className="btn btn-soft" onClick={addTime}>
                <IconPlus size={14} /> Add time
              </button>
            </div>
          )}
        </div>

        <div className="field">
          <label className="field-label">Message (optional)</label>
          <input
            className="input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Don't forget!"
            maxLength={140}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 600 }}>Enabled</div>
            <div className="muted">Pause without losing the schedule.</div>
          </div>
          <div className={`switch ${enabled ? "on" : ""}`} onClick={() => setEnabled(!enabled)} />
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "space-between", marginTop: 6 }}>
          {existing && (
            <button className="btn btn-ghost" onClick={remove} disabled={busy} style={{ color: "var(--danger)" }}>
              <IconTrash size={14} /> Remove
            </button>
          )}
          <div style={{ flex: 1 }} />
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save} disabled={busy || times.length === 0}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
