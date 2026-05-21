import { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Flame, IconHome, IconList, IconTrophy, IconUser } from "./Icons";
import { SparkMascot } from "./Spark";
import { useAuth } from "../auth/AuthContext";

const NAV = [
  { to: "/", label: "Today", icon: IconHome, mobileLabel: "Today" },
  { to: "/habits", label: "Habits", icon: IconList, mobileLabel: "Habits" },
  { to: "/streaks", label: "Streaks", icon: IconTrophy, mobileLabel: "Streaks" },
  { to: "/profile", label: "Profile", icon: IconUser, mobileLabel: "Me" },
] as const;

function Sidebar() {
  const { user } = useAuth();
  const initials = (user?.email ?? "??").slice(0, 2).toUpperCase();
  return (
    <aside className="sidebar">
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 14px 22px" }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: "linear-gradient(150deg, #FFB347, #FF4D2E)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-glow-coral)",
          }}
        >
          <Flame size={18} />
        </div>
        <span className="display" style={{ fontSize: 18 }}>habit.</span>
      </div>
      {NAV.map((it) => {
        const Icon = it.icon;
        return (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.to === "/"}
            className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}
          >
            <Icon size={18} stroke={2.2} />
            {it.label}
          </NavLink>
        );
      })}
      <div style={{ flex: 1 }} />
      <div
        className="card"
        style={{
          background: "linear-gradient(160deg, rgba(255,179,71,.18), rgba(255,77,46,.10))",
          border: "1px solid rgba(255,122,89,.25)",
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          marginBottom: 14,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -8, top: -8, opacity: 0.35 }}>
          <SparkMascot mood="happy" size={70} breathing={false} />
        </div>
        <div
          style={{
            fontSize: 11,
            color: "var(--ink-3)",
            fontWeight: 700,
            letterSpacing: ".08em",
            textTransform: "uppercase",
          }}
        >
          Spark says
        </div>
        <div className="display" style={{ fontSize: 14, color: "var(--ink)", maxWidth: 130 }}>
          Keep the streak alive ✨
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderTop: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #FF7A59, #B388FF)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          {initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis" }}>
            {user?.email ?? "guest"}
          </span>
          <span style={{ fontSize: 11, color: "var(--ink-3)" }}>{user?.timezone ?? "UTC"}</span>
        </div>
      </div>
    </aside>
  );
}

function TabBar() {
  const loc = useLocation();
  return (
    <nav className="tabbar">
      {NAV.map((it) => {
        const Icon = it.icon;
        const isActive = it.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(it.to);
        return (
          <NavLink key={it.to} to={it.to} end={it.to === "/"} className={`tab-item ${isActive ? "active" : ""}`}>
            {isActive && <span className="tab-pill" />}
            <Icon size={22} stroke={2.2} />
            <span>{it.mobileLabel}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main bg-sunny">{children}</main>
      <TabBar />
    </div>
  );
}
