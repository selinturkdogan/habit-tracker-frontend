import { CSSProperties, useEffect, useId, useState } from "react";
import { Flame, IconClock, IconX, Snowflake, TinyCheck } from "./Icons";

// ─────────── Completion ring ───────────
export const CompletionRing = ({
  value = 0.66,
  size = 220,
  stroke = 22,
  label,
  sublabel,
  animate = true,
}: {
  value?: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  animate?: boolean;
}) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [v, setV] = useState(animate ? 0 : value);
  useEffect(() => {
    if (!animate) {
      setV(value);
      return;
    }
    const t = setTimeout(() => setV(value), 80);
    return () => clearTimeout(t);
  }, [animate, value]);
  const id = useId().replace(/:/g, "-");

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`r-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFB347" />
            <stop offset="50%" stopColor="#FF7A59" />
            <stop offset="100%" stopColor="#FF4D2E" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--surface-2)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#r-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(.34,1.56,.64,1)" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="num display" style={{ fontSize: size * 0.28, lineHeight: 1, color: "var(--ink)" }}>
          {Math.round(v * 100)}
          <span style={{ fontSize: size * 0.13, opacity: 0.6 }}>%</span>
        </div>
        {label && (
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--ink-3)",
              marginTop: 6,
              letterSpacing: ".06em",
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
        )}
        {sublabel && (
          <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 2 }}>{sublabel}</div>
        )}
      </div>
    </div>
  );
};

// ─────────── Check-in button ───────────
export const CheckInButton = ({
  done = false,
  size = 56,
  onClick,
  disabled = false,
}: {
  done?: boolean;
  size?: number;
  onClick?: () => void;
  disabled?: boolean;
}) => {
  const [confetti, setConfetti] = useState<
    { id: number; angle: number; color: string }[]
  >([]);
  const handleClick = () => {
    if (done || disabled) return;
    const pieces = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      angle: (i / 12) * Math.PI * 2,
      color: ["#FF7A59", "#FFB347", "#34D399", "#B388FF", "#FBBF24"][i % 5],
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 900);
    onClick?.();
  };
  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: done ? "0" : "2.5px solid var(--line-strong)",
        background: done ? "linear-gradient(180deg, #58E5AB, #34D399)" : "var(--surface)",
        cursor: done || disabled ? "default" : "pointer",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: done
          ? "0 0 0 6px rgba(52,211,153,.18), 0 12px 28px -8px rgba(52,211,153,.45)"
          : "var(--shadow-sm)",
        transition: "transform .25s cubic-bezier(.34,1.56,.64,1), background .25s, box-shadow .25s",
      }}
    >
      {done && <TinyCheck size={size * 0.4} />}
      {confetti.map((p) => {
        const dx = Math.cos(p.angle) * 60;
        const dy = Math.sin(p.angle) * 60;
        const cr = (Math.random() * 720 - 360) | 0;
        return (
          <span
            key={p.id}
            style={{
              position: "absolute",
              width: 8,
              height: 8,
              borderRadius: 2,
              background: p.color,
              ["--cx" as any]: `${dx}px`,
              ["--cy" as any]: `${dy}px`,
              ["--cr" as any]: `${cr}deg`,
              animation: "confetti .8s ease-out forwards",
              pointerEvents: "none",
            }}
          />
        );
      })}
    </button>
  );
};

// ─────────── Liquid check (big) ───────────
export const LiquidCheck = ({
  size = 64,
  filled = false,
  onClick,
}: {
  size?: number;
  filled?: boolean;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      border: filled ? "0" : "2.5px solid var(--line-strong)",
      background: "var(--surface)",
      position: "relative",
      overflow: "hidden",
      cursor: filled ? "default" : "pointer",
      boxShadow: filled
        ? "0 0 0 5px rgba(52,211,153,.18), var(--shadow-md)"
        : "var(--shadow-sm)",
      transition: "box-shadow .25s, border-color .25s",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: filled ? "100%" : "0%",
        background: "linear-gradient(180deg,#58E5AB,#34D399)",
        transition: "height .55s cubic-bezier(.34,1.56,.64,1)",
        borderRadius: "50%",
      }}
    />
    {filled && (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <TinyCheck size={size * 0.42} color="white" />
      </div>
    )}
  </button>
);

// ─────────── Streak flame stat ───────────
export const StreakStat = ({
  count,
  intense = false,
  label = "day streak",
  size = 36,
}: {
  count: number;
  intense?: boolean;
  label?: string;
  size?: number;
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <Flame size={size} intense={intense} />
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span
        className="num display fire-text"
        style={{ fontSize: size * 0.95, lineHeight: 1, fontWeight: 700 }}
      >
        {count}
      </span>
      {label && (
        <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-3)", letterSpacing: ".05em" }}>
          {label}
        </span>
      )}
    </div>
  </div>
);

// ─────────── Freeze chip ───────────
export const FreezeChip = ({ count = 1, label = "freezes" }: { count?: number; label?: string }) => (
  <div
    className="chip"
    style={{
      background: "linear-gradient(135deg, rgba(94,194,255,.15), rgba(179,136,255,.15))",
      borderColor: "rgba(94,194,255,.35)",
      color: "var(--ink)",
      padding: "8px 14px",
    }}
  >
    <Snowflake size={16} />
    <span className="num" style={{ fontWeight: 700 }}>{count}</span>
    <span style={{ color: "var(--ink-3)", fontSize: 12 }}>{label}</span>
  </div>
);

// ─────────── Mini 7-day strip ───────────
export type StripDay = "done" | "miss" | "freeze" | "today" | "off";
export const MiniStrip = ({ days }: { days: StripDay[] }) => (
  <div style={{ display: "flex", gap: 4 }}>
    {days.map((d, i) => (
      <div key={i} className={`strip-cell ${d}`} />
    ))}
  </div>
);

// ─────────── Calendar Heatmap ───────────
export type CellStatus = "done" | "miss" | "freeze" | "off" | "future";
export const CalendarHeatmap = ({
  data,
  cols = 15,
  rows = 6,
  cellSize = 18,
  gap = 6,
}: {
  data?: CellStatus[];
  cols?: number;
  rows?: number;
  cellSize?: number;
  gap?: number;
}) => {
  const cells = data ?? Array.from({ length: cols * rows }, (_, i) => {
    const r = Math.random();
    if (i > cols * rows - 3) return "future" as CellStatus;
    if (r > 0.85) return "miss" as CellStatus;
    if (r > 0.8) return "freeze" as CellStatus;
    if (r > 0.05) return "done" as CellStatus;
    return "off" as CellStatus;
  });
  const colorFor = (s: CellStatus) => {
    switch (s) {
      case "done":
        return "linear-gradient(135deg,#58E5AB,#34D399)";
      case "miss":
        return "var(--surface-2)";
      case "freeze":
        return "linear-gradient(135deg,#5EC2FF,#B388FF)";
      case "off":
      case "future":
        return "transparent";
    }
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`, gap }}>
      {cells.map((s, i) => (
        <div
          key={i}
          title={s}
          style={{
            width: cellSize,
            height: cellSize,
            borderRadius: 5,
            background: colorFor(s),
            border: s === "off" || s === "future" ? "1.5px dashed var(--line)" : "0",
            animation: `popin .55s cubic-bezier(.34,1.56,.64,1) ${i * 12}ms both`,
          }}
        />
      ))}
    </div>
  );
};

// ─────────── Reminder time chip ───────────
export const ReminderTimeChip = ({ time, onDelete }: { time: string; onDelete?: () => void }) => (
  <div className="chip" style={{ padding: "8px 12px", gap: 8, fontSize: 13 }}>
    <IconClock size={14} />
    <span className="num">{time}</span>
    {onDelete && (
      <button
        onClick={onDelete}
        style={{
          marginLeft: 4,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "transparent",
          color: "var(--ink-3)",
          border: 0,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconX size={12} />
      </button>
    )}
  </div>
);

// ─────────── Toast ───────────
export type ToastKind = "info" | "success" | "error" | "warning";
export const Toast = ({
  kind = "info",
  title,
  body,
  duration = 4,
}: {
  kind?: ToastKind;
  title: string;
  body?: string;
  duration?: number;
}) => {
  const bg = {
    info: "var(--surface)",
    success: "linear-gradient(180deg,#58E5AB22,#34D39922)",
    error: "linear-gradient(180deg,#FECDD355,#FB718533)",
    warning: "linear-gradient(180deg,#FEF3C755,#FBBF2433)",
  }[kind];
  const accent = {
    info: "var(--ink)",
    success: "var(--success)",
    error: "var(--danger)",
    warning: "var(--warning)",
  }[kind];
  return (
    <div
      style={{
        background: bg,
        borderRadius: 16,
        padding: "12px 16px",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--line)",
        minWidth: 280,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: 999,
            background: accent,
            boxShadow: `0 0 0 4px ${accent}33`,
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, color: "var(--ink)", fontSize: 13.5 }}>{title}</div>
          {body && <div style={{ color: "var(--ink-2)", fontSize: 12.5, marginTop: 2 }}>{body}</div>}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: accent,
          opacity: 0.5,
          transformOrigin: "left",
          animation: `shrink-x ${duration}s linear forwards`,
        }}
      />
    </div>
  );
};

export const SkeletonRect = ({
  w = "100%",
  h = 16,
  r = 8,
  style,
}: {
  w?: number | string;
  h?: number | string;
  r?: number;
  style?: CSSProperties;
}) => <div className="skeleton" style={{ width: w, height: h, borderRadius: r, ...style }} />;
