// Mobile screens (390 wide). Dashboard, Habits, Detail, Streaks, Profile.

// ─────────────────── Mobile Dashboard ───────────────────
const MobileDashboard = ({ atRisk = false }) => (
  <div className="app bg-sunny" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ padding: "8px 22px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 13, color: "var(--ink-3)", fontWeight: 600 }}>Tuesday, May 21</div>
      <div className="display" style={{ fontSize: 32, color: "var(--ink)" }}>
        Hey Sam, <span className="fire-text">good morning ✦</span>
      </div>
      <div style={{ fontSize: 13.5, color: "var(--ink-2)" }}>
        {atRisk ? "1 habit needs you before midnight." : "3 habits waiting for you today ✨"}
      </div>
    </div>

    {/* Hero ring */}
    <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 16px" }}>
      <CompletionRing value={0.66} size={210} stroke={20} label="today" sublabel="2 of 3 done" />
    </div>

    {/* Stat chips */}
    <div style={{ display: "flex", gap: 8, padding: "0 22px 16px", overflow: "hidden" }}>
      <div className="chip" style={{ flex: 1, padding: "10px 12px", justifyContent: "center", display: "flex" }}>
        <Flame size={16} intense />
        <span><b className="num">3</b> active</span>
      </div>
      <div className="chip" style={{ flex: 1, padding: "10px 12px", justifyContent: "center", display: "flex" }}>
        <IconTrophy size={14} color="var(--warning)" />
        <span><b className="num">47</b> longest</span>
      </div>
      <div className="chip" style={{ flex: 1, padding: "10px 12px", justifyContent: "center", display: "flex",
        background: "linear-gradient(135deg, rgba(94,194,255,.15), rgba(179,136,255,.15))",
        borderColor: "rgba(94,194,255,.35)",
      }}>
        <Snowflake size={14} />
        <span><b className="num">2</b> freezes</span>
      </div>
    </div>

    {/* Today list */}
    <div style={{ flex: 1, padding: "0 22px 100px", overflow: "hidden", display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 2 }}>Today</div>

      {atRisk && (
        <div className="card halo-amber" style={{ padding: 14, display: "flex", alignItems: "center", gap: 14, borderTop: "4px solid #FBBF24" }}>
          <LiquidCheck size={48} filled={false} />
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 17 }}>Read 20 pages</div>
            <div style={{ fontSize: 11.5, color: "var(--warning)", fontWeight: 700, marginTop: 2 }}>● At risk · before midnight</div>
          </div>
          <StreakStat count={12} intense size={22} label="" />
        </div>
      )}

      <div className="card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 14, borderTop: "4px solid #34D399" }}>
        <LiquidCheck size={48} filled />
        <div style={{ flex: 1 }}>
          <div className="display" style={{ fontSize: 17, opacity: .65, textDecoration: "line-through" }}>Morning stretch</div>
          <div style={{ fontSize: 12, color: "var(--success)", marginTop: 2, fontWeight: 600 }}>Done · 7:42am</div>
        </div>
        <StreakStat count={47} size={22} label="" />
      </div>

      <div className="card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 14, borderTop: "4px solid #5EC2FF" }}>
        <LiquidCheck size={48} filled />
        <div style={{ flex: 1 }}>
          <div className="display" style={{ fontSize: 17, opacity: .65, textDecoration: "line-through" }}>Drink 8 glasses</div>
          <div style={{ fontSize: 12, color: "var(--success)", marginTop: 2, fontWeight: 600 }}>Done · 9:18am</div>
        </div>
        <StreakStat count={3} size={22} label="" />
      </div>

      <div className="card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 14, borderTop: "4px solid #B388FF" }}>
        <LiquidCheck size={48} filled={false} />
        <div style={{ flex: 1 }}>
          <div className="display" style={{ fontSize: 17 }}>Meditate 10 min</div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>Reminder · 8:30pm</div>
        </div>
        <StreakStat count={1} size={22} label="" />
      </div>
    </div>

    <TabBar active="home" />
  </div>
);

// ─────────────────── Mobile Habits list ───────────────────
const MobileHabits = ({ filter = "all" }) => (
  <div className="app" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ padding: "8px 22px 14px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <div className="display" style={{ fontSize: 28 }}>Habits</div>
      <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>4 active</div>
    </div>

    <div style={{ padding: "0 22px 12px", display: "flex", gap: 6, position: "relative" }}>
      {["All", "Active", "At risk"].map((f, i) => {
        const active = (filter === "all" && i === 0) || (filter === "at-risk" && i === 2);
        return (
          <div key={f} style={{
            padding: "8px 14px", borderRadius: 999,
            fontSize: 12.5, fontWeight: 700,
            background: active ? "var(--ink)" : "var(--surface-2)",
            color: active ? "var(--surface)" : "var(--ink-2)",
            border: "1px solid var(--line)",
            position: "relative",
          }}>{f}{i === 2 && <span style={{ marginLeft: 6, opacity: .8 }}>·1</span>}</div>
        );
      })}
    </div>

    <div style={{ flex: 1, padding: "4px 22px 110px", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start" }}>
      <HabitCard title="Read 20 pages" freq="Daily" streak={12} color="#FBBF24" atRisk intenseFlame
        days={["done","done","done","miss","done","done","today"]} />
      <HabitCard title="Morning stretch" freq="Daily" streak={47} color="#34D399"
        days={["done","done","done","done","done","done","done"]} />
      <HabitCard title="Drink water" freq="Daily" streak={3} color="#5EC2FF"
        days={["done","miss","done","done","freeze","done","done"]} freezeUsedToday />
      <HabitCard title="Meditate" freq="Mon–Fri" streak={1} color="#B388FF"
        days={["done","off","off","done","done","miss","today"]} />
    </div>

    <button className="fab" style={{ right: 26, bottom: 104 }}>
      <IconPlus size={26} stroke={2.6} />
    </button>

    <TabBar active="habits" />
  </div>
);

// ─────────────────── Mobile Habit Detail ───────────────────
const MobileDetail = ({ done = false }) => (
  <div className="app" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    {/* Hero header */}
    <div style={{
      background: "linear-gradient(160deg, #FFD27A 0%, #FF7A59 60%, #FF4D2E 100%)",
      padding: "8px 22px 28px", color: "white", position: "relative", overflow: "hidden",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconArrowLeft size={18} color="white" />
        </div>
        <div style={{ flex: 1, fontSize: 12, fontWeight: 700, letterSpacing: ".1em", opacity: .85, textTransform: "uppercase" }}>Daily · 47 day streak</div>
        <IconEdit size={18} color="white" />
      </div>
      <div className="display" style={{ fontSize: 28, lineHeight: 1.1 }}>Morning stretch</div>
      <div style={{ fontSize: 13, opacity: .9, marginTop: 4 }}>10 minutes, before coffee</div>

      {/* flame particles */}
      <div style={{ position: "absolute", top: 60, right: 16, opacity: .55 }}>
        <Flame size={96} />
      </div>
    </div>

    {/* Big streak number */}
    <div style={{ padding: "20px 22px 8px", textAlign: "center" }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        <div className="num display fire-text" style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>47</div>
        {/* rising particles */}
        <span style={{ position: "absolute", top: -8, left: -10, opacity: .6 }}><Flame size={16} intense /></span>
        <span style={{ position: "absolute", top: 4, right: -16, opacity: .5 }}><Flame size={12} /></span>
      </div>
      <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: -4, fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase" }}>day streak</div>
    </div>

    {/* Stat trio */}
    <div style={{ padding: "0 22px 12px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
      <div className="card" style={{ padding: "12px 10px", textAlign: "center" }}>
        <Flame size={20} style={{ margin: "0 auto" }} />
        <div className="num" style={{ fontWeight: 700, fontSize: 19, marginTop: 4 }}>47</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>Current</div>
      </div>
      <div className="card" style={{ padding: "12px 10px", textAlign: "center" }}>
        <IconTrophy size={20} color="#FBBF24" style={{ margin: "0 auto" }} />
        <div className="num" style={{ fontWeight: 700, fontSize: 19, marginTop: 4 }}>62</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>Longest</div>
      </div>
      <div className="card" style={{ padding: "12px 10px", textAlign: "center" }}>
        <Snowflake size={20} style={{ margin: "0 auto" }} spin />
        <div className="num" style={{ fontWeight: 700, fontSize: 19, marginTop: 4 }}>2</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>Freezes</div>
      </div>
    </div>

    {/* Check-in button */}
    <div style={{ padding: "8px 22px 18px" }}>
      <button style={{
        width: "100%", border: 0, cursor: "pointer",
        background: done
          ? "linear-gradient(180deg, #58E5AB, #34D399)"
          : "linear-gradient(180deg, #FF8C70, #FF5E3A)",
        color: "white",
        padding: "16px",
        borderRadius: 22,
        fontFamily: "var(--display)",
        fontSize: 18, fontWeight: 600,
        boxShadow: done ? "0 0 0 6px rgba(52,211,153,.2)" : "var(--shadow-glow-coral)",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
      }}>
        {done
          ? <><IconCheck size={20} color="white" /> Checked in · See you tomorrow!</>
          : <>Check in for today <IconChevronRight size={18} color="white" /></>}
      </button>
    </div>

    {/* 90 day heatmap */}
    <div style={{ padding: "4px 22px 18px", flex: 1, overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <div className="display" style={{ fontSize: 16 }}>Last 90 days</div>
        <div style={{ fontSize: 11, color: "var(--ink-3)" }}>Mar – May</div>
      </div>
      <CalendarHeatmap cols={15} rows={6} cellSize={18} gap={5} />
      <div style={{ display: "flex", gap: 12, marginTop: 12, fontSize: 11, color: "var(--ink-3)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span className="strip-cell done" style={{ width: 10, height: 10 }} /> done</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span className="strip-cell freeze" style={{ width: 10, height: 10 }} /> freeze</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span className="strip-cell miss" style={{ width: 10, height: 10 }} /> missed</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 10, border: "1.5px dashed var(--line-strong)", borderRadius: 3 }} /> off</span>
      </div>
    </div>

    <TabBar active="habits" />
  </div>
);

// ─────────────────── Mobile Streaks Overview ───────────────────
const MobileStreaks = () => (
  <div className="app" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ padding: "8px 22px 12px" }}>
      <div className="display" style={{ fontSize: 28 }}>Streaks</div>
      <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 2 }}>Your blazing trail ✦</div>
    </div>

    {/* Hero: top streak */}
    <div style={{ padding: "0 22px 16px" }}>
      <div className="card" style={{
        background: "linear-gradient(160deg, #FFD27A 0%, #FF7A59 100%)",
        border: "0", color: "white",
        padding: "22px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -6, right: 14 }}>
          <IconCrown size={28} color="white" style={{
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,.25))",
          }} />
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", opacity: .85, textTransform: "uppercase" }}>Your longest active streak</div>
        <div className="display" style={{ fontSize: 22, marginTop: 6 }}>Morning stretch</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 8 }}>
          <div className="num display" style={{ fontSize: 64, lineHeight: 1, fontWeight: 700 }}>47</div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>day streak</div>
        </div>
      </div>
    </div>

    {/* Other habits ranked */}
    <div style={{ flex: 1, padding: "0 22px 110px", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase" }}>The rest</div>
      {[
        { rank: 2, title: "Read 20 pages", streak: 12, color: "#FBBF24", risk: true },
        { rank: 3, title: "Drink water", streak: 3, color: "#5EC2FF", risk: false },
        { rank: 4, title: "Meditate", streak: 1, color: "#B388FF", risk: false },
      ].map((h) => (
        <div key={h.rank} className={`card ${h.risk ? "halo-amber" : ""}`} style={{ padding: 14, display: "flex", alignItems: "center", gap: 14, borderLeft: `4px solid ${h.color}` }}>
          <div className="num display" style={{ fontSize: 22, color: "var(--ink-3)", fontWeight: 700, width: 28 }}>#{h.rank}</div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 16 }}>{h.title}</div>
            {h.risk && <div style={{ fontSize: 11, fontWeight: 700, color: "var(--warning)" }}>● at risk</div>}
          </div>
          <StreakStat count={h.streak} intense={h.risk} size={24} label="" />
        </div>
      ))}
    </div>

    <TabBar active="streaks" />
  </div>
);

// ─────────────────── Mobile Profile ───────────────────
const MobileProfile = ({ theme = "auto" }) => (
  <div className="app" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ padding: "8px 22px 18px" }}>
      <div className="display" style={{ fontSize: 28 }}>You</div>
    </div>

    {/* Avatar block */}
    <div style={{ padding: "0 22px 22px", textAlign: "center" }}>
      <div style={{
        width: 96, height: 96, borderRadius: "50%", margin: "0 auto",
        background: "linear-gradient(135deg, #FF7A59, #B388FF)",
        color: "white", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 38, fontWeight: 700, fontFamily: "var(--display)",
        boxShadow: "var(--shadow-md)",
      }}>SK</div>
      <div className="display" style={{ fontSize: 22, marginTop: 14 }}>Sam Karim</div>
      <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 2 }}>sam@kara.studio · since Apr 2026</div>
    </div>

    {/* Stats strip */}
    <div style={{ padding: "0 22px 16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
      <div className="card" style={{ padding: "10px", textAlign: "center" }}>
        <div className="num display fire-text" style={{ fontSize: 22, fontWeight: 700 }}>4</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>active</div>
      </div>
      <div className="card" style={{ padding: "10px", textAlign: "center" }}>
        <div className="num display fire-text" style={{ fontSize: 22, fontWeight: 700 }}>62</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>longest</div>
      </div>
      <div className="card" style={{ padding: "10px", textAlign: "center" }}>
        <div className="num display ice-text" style={{ fontSize: 22, fontWeight: 700 }}>2</div>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600 }}>freezes</div>
      </div>
    </div>

    {/* Settings rows */}
    <div style={{ padding: "0 22px 110px", display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="card" style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 12 }}>Appearance</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Theme</span>
          <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2 }}>
            {[
              { id: "light", icon: IconSun },
              { id: "auto", icon: IconSparkles },
              { id: "dark", icon: IconMoon },
            ].map(o => {
              const Icon = o.icon;
              const a = theme === o.id;
              return (
                <div key={o.id} style={{
                  padding: "6px 12px", borderRadius: 999,
                  background: a ? "var(--surface)" : "transparent",
                  boxShadow: a ? "var(--shadow-sm)" : "none",
                  color: a ? "var(--coral)" : "var(--ink-3)",
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 12, fontWeight: 600,
                }}>
                  <Icon size={14} stroke={2.2} />
                  {o.id}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase" }}>Account</div>
        {[
          { icon: IconGlobe, label: "Timezone", value: "America/Los_Angeles" },
          { icon: IconBell, label: "Notifications", value: "On" },
          { icon: IconUser, label: "Email", value: "sam@kara.studio" },
        ].map((r, i) => {
          const Icon = r.icon;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Icon size={16} color="var(--ink-3)" />
              <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{r.label}</span>
              <span style={{ fontSize: 13, color: "var(--ink-3)" }}>{r.value}</span>
              <IconChevronRight size={14} color="var(--ink-3)" />
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, color: "var(--danger)" }}>
        <IconLogout size={16} />
        <span style={{ fontSize: 14, fontWeight: 700 }}>Log out</span>
      </div>
    </div>

    <TabBar active="profile" />
  </div>
);

Object.assign(window, { MobileDashboard, MobileHabits, MobileDetail, MobileStreaks, MobileProfile });
