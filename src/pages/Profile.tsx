import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { IconGlobe, IconLogout, IconMoon, IconSun } from "../components/Icons";
import { SparkMascot } from "../components/Spark";

const TIMEZONES = [
  "UTC",
  "Europe/Istanbul",
  "Europe/London",
  "Europe/Berlin",
  "America/New_York",
  "America/Los_Angeles",
  "Asia/Tokyo",
  "Asia/Dubai",
  "Australia/Sydney",
];

export function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const nav = useNavigate();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") ?? "light";
  });
  const [tz, setTz] = useState(user?.timezone ?? "UTC");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) setTz(user.timezone);
  }, [user]);

  const saveTz = async () => {
    setSaving(true);
    try {
      await updateUser({ timezone: tz });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    nav("/login", { replace: true });
  };

  const initials = (user?.email ?? "??").slice(0, 2).toUpperCase();

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      <div className="display" style={{ fontSize: 32 }}>Profile</div>

      <div
        className="card noise"
        style={{
          padding: 28,
          display: "flex",
          alignItems: "center",
          gap: 22,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #FF7A59, #B388FF)",
            color: "white",
            fontWeight: 700,
            fontSize: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {initials}
        </div>
        <div style={{ flex: 1, minWidth: 180 }}>
          <div className="display" style={{ fontSize: 22 }}>{user?.email ?? "Guest"}</div>
          <div className="muted" style={{ marginTop: 4 }}>
            Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}
          </div>
        </div>
        <SparkMascot mood="happy" size={72} />
      </div>

      <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="display" style={{ fontSize: 18 }}>Preferences</div>

        <Row icon={<IconGlobe size={18} />} title="Timezone" subtitle="Used to determine your day boundary">
          <div style={{ display: "flex", gap: 8 }}>
            <select className="input" style={{ width: 200 }} value={tz} onChange={(e) => setTz(e.target.value)}>
              {TIMEZONES.includes(tz) ? null : <option value={tz}>{tz}</option>}
              {TIMEZONES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <button className="btn btn-soft" onClick={saveTz} disabled={saving || tz === user?.timezone}>
              Save
            </button>
          </div>
        </Row>

        <Row
          icon={theme === "light" ? <IconSun size={18} /> : <IconMoon size={18} />}
          title="Theme"
          subtitle={theme === "light" ? "Sunny light mode" : "Cozy dark mode"}
        >
          <div className={`switch ${theme === "dark" ? "on" : ""}`} onClick={() => setTheme(theme === "light" ? "dark" : "light")} />
        </Row>
      </div>

      <button className="btn btn-soft" onClick={handleLogout} style={{ alignSelf: "flex-start", color: "var(--danger)" }}>
        <IconLogout size={16} /> Sign out
      </button>
    </div>
  );
}

function Row({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: "var(--surface-2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 180 }}>
        <div style={{ fontWeight: 600 }}>{title}</div>
        <div className="muted">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}
