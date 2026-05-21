// Main app — assembles the design canvas.
const { useState } = React;

function App() {
  return (
    <DesignCanvas>
      <DCSection id="hero" title="01 — Cover" subtitle="The system at a glance">
        <DCArtboard id="cover" label="Habit Tracker · cover" width={1280} height={720}>
          <Cover />
        </DCArtboard>
      </DCSection>

      <DCSection id="auth" title="02 — Auth" subtitle="Welcome back, Spark missed you">
        <DCArtboard id="login-light" label="Sign in · light" width={1280} height={800}>
          <AuthScreen mode="login" />
        </DCArtboard>
        <DCArtboard id="register-light" label="Register · light" width={1280} height={800}>
          <AuthScreen mode="register" />
        </DCArtboard>
        <DCArtboard id="login-dark" label="Sign in · dark" width={1280} height={800}>
          <div className="dark" style={{ width: "100%", height: "100%" }}><AuthScreen mode="login" /></div>
        </DCArtboard>
      </DCSection>

      <DCSection id="dashboard" title="03 — Dashboard" subtitle="The joyful home">
        <DCArtboard id="desk-dash-light" label="Desktop · happy path" width={1280} height={800}>
          <DesktopFrame><DesktopDashboard /></DesktopFrame>
        </DCArtboard>
        <DCArtboard id="mobile-dash-light" label="Mobile · happy path" width={420} height={870}>
          <PhoneFrame><MobileDashboard /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-dash-risk" label="Mobile · 1 at risk" width={420} height={870}>
          <PhoneFrame><MobileDashboard atRisk /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-dash-dark" label="Mobile · dark" width={420} height={870}>
          <PhoneFrame dark><MobileDashboard /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="desk-dash-dark" label="Desktop · dark" width={1280} height={800}>
          <DesktopFrame dark><DesktopDashboard /></DesktopFrame>
        </DCArtboard>
      </DCSection>

      <DCSection id="habits" title="04 — Habits list" subtitle="Bento of every habit">
        <DCArtboard id="desk-habits" label="Desktop · bento" width={1280} height={800}>
          <DesktopFrame><DesktopHabits /></DesktopFrame>
        </DCArtboard>
        <DCArtboard id="mobile-habits-light" label="Mobile · all" width={420} height={870}>
          <PhoneFrame><MobileHabits /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-habits-risk" label="Mobile · at risk filter" width={420} height={870}>
          <PhoneFrame><MobileHabits filter="at-risk" /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-habits-dark" label="Mobile · dark" width={420} height={870}>
          <PhoneFrame dark><MobileHabits /></PhoneFrame>
        </DCArtboard>
      </DCSection>

      <DCSection id="detail" title="05 — Habit detail" subtitle="The heatmap, the streak, the freeze">
        <DCArtboard id="desk-detail" label="Desktop · Morning stretch" width={1280} height={800}>
          <DesktopFrame><DesktopDetail /></DesktopFrame>
        </DCArtboard>
        <DCArtboard id="mobile-detail" label="Mobile · idle" width={420} height={870}>
          <PhoneFrame><MobileDetail /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-detail-done" label="Mobile · checked in" width={420} height={870}>
          <PhoneFrame><MobileDetail done /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-detail-dark" label="Mobile · dark" width={420} height={870}>
          <PhoneFrame dark><MobileDetail /></PhoneFrame>
        </DCArtboard>
      </DCSection>

      <DCSection id="streaks-profile" title="06 — Streaks & profile" subtitle="The leaderboard of you">
        <DCArtboard id="mobile-streaks" label="Streaks · light" width={420} height={870}>
          <PhoneFrame><MobileStreaks /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-streaks-dark" label="Streaks · dark" width={420} height={870}>
          <PhoneFrame dark><MobileStreaks /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-profile" label="Profile · light" width={420} height={870}>
          <PhoneFrame><MobileProfile theme="auto" /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="mobile-profile-dark" label="Profile · dark" width={420} height={870}>
          <PhoneFrame dark><MobileProfile theme="dark" /></PhoneFrame>
        </DCArtboard>
      </DCSection>

      <DCSection id="modals" title="07 — Modals & drawers" subtitle="Create flow, freeze confirm, reminders">
        <DCArtboard id="create-modal" label="Create habit · step 3/4" width={1100} height={720}>
          <div className="app" style={{ width: "100%", height: "100%" }}>
            <CreateModal step={3} />
          </div>
        </DCArtboard>
        <DCArtboard id="freeze-modal" label="Freeze confirm · frozen Spark" width={700} height={720}>
          <FreezeModal />
        </DCArtboard>
        <DCArtboard id="reminder-drawer" label="Reminder drawer · right" width={780} height={720}>
          <div className="app" style={{ width: "100%", height: "100%" }}>
            <ReminderDrawer />
          </div>
        </DCArtboard>
      </DCSection>

      <DCSection id="states" title="08 — Edge states" subtitle="Empty · loading · celebration · toasts">
        <DCArtboard id="celebration" label="Celebration · longest beaten" width={1100} height={720}>
          <CelebrationOverlay />
        </DCArtboard>
        <DCArtboard id="empty" label="Empty · Spark napping" width={420} height={870}>
          <PhoneFrame><EmptyState /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="loading" label="Loading · shimmer" width={420} height={870}>
          <PhoneFrame><LoadingState /></PhoneFrame>
        </DCArtboard>
        <DCArtboard id="toasts" label="Toast stack" width={420} height={620}>
          <ToastStack />
        </DCArtboard>
      </DCSection>

      <DCSection id="system" title="09 — Design system" subtitle="Tokens, type, components">
        <DCArtboard id="style-guide" label="Style guide" width={1280} height={820}>
          <StyleGuide />
        </DCArtboard>
        <DCArtboard id="motion-spec" label="Motion spec" width={1280} height={820}>
          <MotionSpec />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

// ─────────────────── Cover artboard ───────────────────
const Cover = () => (
  <div className="app bg-sunny" style={{ width: "100%", height: "100%", padding: 56, display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 40, alignItems: "center" }}>
    <div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 14px", borderRadius: 999, background: "var(--surface)", border: "1px solid var(--line)", boxShadow: "var(--shadow-sm)" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", boxShadow: "0 0 0 3px rgba(52,211,153,.25)" }} />
        <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--ink-2)" }}>Habit tracker · v0.1</span>
      </div>
      <div className="display" style={{ fontSize: 84, lineHeight: .98, marginTop: 24 }}>
        Tiny daily<br/>
        wins, <span className="fire-text">big fire</span>.
      </div>
      <div style={{ fontSize: 17, color: "var(--ink-2)", marginTop: 18, maxWidth: 520, lineHeight: 1.5 }}>
        A vibrant, joyful habit tracker. Streaks that celebrate you, freezes that forgive you, and a tiny flame named Spark cheering along the way.
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 28 }}>
        <button className="btn btn-primary" style={{ padding: "14px 24px", fontSize: 15 }}>Plant my first habit <IconChevronRight size={16} color="white" /></button>
        <button className="btn btn-ghost" style={{ padding: "14px 24px", fontSize: 15 }}>See the system</button>
      </div>
      <div style={{ marginTop: 40, display: "flex", gap: 28 }}>
        <ComboStat num="9" label="screens" />
        <ComboStat num="14" label="motion specs" />
        <ComboStat num="5" label="Spark moods" />
        <ComboStat num="2" label="themes" />
      </div>
    </div>

    {/* Right: spark + ring */}
    <div style={{ position: "relative", height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        position: "absolute", width: 440, height: 440,
        background: "radial-gradient(circle, rgba(255,179,71,.55), rgba(255,77,46,.15) 60%, transparent 80%)",
        filter: "blur(20px)",
      }} />
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <SparkMascot mood="celebrating" size={220} />
        <CompletionRing value={0.87} size={220} stroke={20} label="this week" sublabel="6 of 7 perfect" />
      </div>
      {/* floating chips */}
      <div style={{ position: "absolute", top: 36, left: 14 }}>
        <FreezeChip count={2} />
      </div>
      <div style={{ position: "absolute", bottom: 14, right: 18 }} className="card noise">
        <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <Flame size={22} intense />
          <span className="num display fire-text" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1 }}>47</span>
          <span style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" }}>days</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 200, right: 0 }} className="card">
        <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", boxShadow: "0 0 0 3px rgba(52,211,153,.3)" }} />
          <span style={{ fontSize: 12, fontWeight: 700 }}>Checked in · 7:42am</span>
        </div>
      </div>
    </div>
  </div>
);

const ComboStat = ({ num, label }) => (
  <div>
    <div className="num display fire-text" style={{ fontSize: 36, fontWeight: 700, lineHeight: 1 }}>{num}</div>
    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase", marginTop: 2 }}>{label}</div>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
