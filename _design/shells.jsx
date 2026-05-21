// Shell components: Sidebar (desktop), TabBar (mobile), Phone/Window frames.

const Sidebar = ({ active = "home", user = { name: "Sam K.", initials: "SK" } }) => {
  const items = [
    { id: "home", label: "Today", icon: IconHome },
    { id: "habits", label: "Habits", icon: IconList },
    { id: "streaks", label: "Streaks", icon: IconTrophy },
    { id: "profile", label: "Profile", icon: IconUser },
  ];
  return (
    <div className="sidebar">
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 14px 22px" }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: "linear-gradient(150deg, #FFB347, #FF4D2E)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "var(--shadow-glow-coral)",
        }}>
          <Flame size={18} />
        </div>
        <span className="display" style={{ fontSize: 18 }}>habit&shy;.</span>
      </div>
      {items.map(it => {
        const Icon = it.icon;
        return (
          <div key={it.id} className={`side-link ${active === it.id ? "active" : ""}`}>
            <Icon size={18} stroke={2.2} />
            {it.label}
            {it.id === "habits" && (
              <span className="num" style={{
                marginLeft: "auto", fontSize: 11, fontWeight: 700,
                color: active === "habits" ? "var(--coral)" : "var(--ink-3)",
                background: active === "habits" ? "white" : "var(--surface-2)",
                padding: "2px 8px", borderRadius: 999,
              }}>4</span>
            )}
          </div>
        );
      })}
      <div style={{ flex: 1 }} />
      <div className="card" style={{
        background: "linear-gradient(160deg, rgba(255,179,71,.18), rgba(255,77,46,.10))",
        border: "1px solid rgba(255,122,89,.25)",
        padding: 14, display: "flex", flexDirection: "column", gap: 8,
        marginBottom: 14, position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", right: -8, top: -8, opacity: .35 }}>
          <SparkMascot mood="happy" size={70} breathing={false} />
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>Spark says</div>
        <div className="display" style={{ fontSize: 14, color: "var(--ink)", maxWidth: 130 }}>You're on a 12-day streak!</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderTop: "1px solid var(--line)" }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "linear-gradient(135deg, #FF7A59, #B388FF)",
          color: "white", display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 12,
        }}>{user.initials}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 12.5, fontWeight: 600 }}>{user.name}</span>
          <span style={{ fontSize: 11, color: "var(--ink-3)" }}>PT · 7am-9pm</span>
        </div>
      </div>
    </div>
  );
};

const TabBar = ({ active = "home" }) => {
  const items = [
    { id: "home", label: "Today", icon: IconHome },
    { id: "habits", label: "Habits", icon: IconList },
    { id: "streaks", label: "Streaks", icon: IconTrophy },
    { id: "profile", label: "Me", icon: IconUser },
  ];
  return (
    <div className="tabbar">
      {items.map(it => {
        const Icon = it.icon;
        const isActive = active === it.id;
        return (
          <div key={it.id} className={`tab-item ${isActive ? "active" : ""}`}>
            {isActive && <span className="tab-pill" />}
            <Icon size={22} stroke={2.2} />
            <span>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
};

// iOS-ish status bar for mobile views
const StatusBar = ({ time = "9:41" }) => (
  <div className="statusbar">
    <span className="num">{time}</span>
    <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {/* signal */}
      <svg width="18" height="11" viewBox="0 0 18 11">
        <rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" />
        <rect x="5" y="5" width="3" height="6" rx="1" fill="currentColor" />
        <rect x="10" y="2" width="3" height="9" rx="1" fill="currentColor" />
        <rect x="15" y="0" width="3" height="11" rx="1" fill="currentColor" />
      </svg>
      {/* battery */}
      <svg width="26" height="12" viewBox="0 0 26 12">
        <rect x="0" y="0" width="22" height="12" rx="3" stroke="currentColor" fill="none" strokeWidth="1" opacity=".55" />
        <rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor" />
        <rect x="23" y="3.5" width="2" height="5" rx="1" fill="currentColor" opacity=".55" />
      </svg>
    </span>
  </div>
);

// Phone frame for mobile screens
const PhoneFrame = ({ children, dark = false, width = 390, height = 844, label }) => (
  <div className={dark ? "dark" : ""} style={{
    width, height,
    background: "var(--bg)",
    borderRadius: 44,
    boxShadow: "0 0 0 10px #0F0A24, 0 30px 80px -20px rgba(0,0,0,.4)",
    overflow: "hidden",
    position: "relative",
    fontFamily: "var(--ui)",
    color: "var(--ink)",
  }}>
    {/* Notch */}
    <div style={{
      position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)",
      width: 120, height: 30, borderRadius: 18, background: "#0F0A24", zIndex: 10,
    }} />
    {children}
  </div>
);

// Desktop window frame
const DesktopFrame = ({ children, dark = false, width = 1280, height = 800 }) => (
  <div className={dark ? "dark" : ""} style={{
    width, height,
    background: "var(--bg)",
    borderRadius: 18,
    boxShadow: "0 30px 80px -20px rgba(0,0,0,.3), 0 0 0 1px rgba(0,0,0,.06)",
    overflow: "hidden",
    position: "relative",
    fontFamily: "var(--ui)",
    color: "var(--ink)",
    display: "flex",
  }}>
    {children}
  </div>
);

// Top bar for desktop content area
const TopBar = ({ title, sub, right }) => (
  <div style={{
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "20px 32px", borderBottom: "1px solid var(--line)",
  }}>
    <div>
      <div className="display" style={{ fontSize: 22, color: "var(--ink)" }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 2 }}>{sub}</div>}
    </div>
    {right}
  </div>
);

Object.assign(window, { Sidebar, TabBar, StatusBar, PhoneFrame, DesktopFrame, TopBar });
