// Auth, Modals, Special states, Style Guide, Motion Spec.

// ─────────────────── Auth (desktop split) ───────────────────
const AuthScreen = ({ mode = "login" }) => (
  <div className="app" style={{ width: "100%", height: "100%", display: "flex", overflow: "hidden" }}>
    {/* Left: blob + Spark */}
    <div className="bg-sunny" style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {/* Animated blob */}
      <div style={{
        position: "absolute", width: 460, height: 460,
        background: "radial-gradient(circle at 35% 35%, #FFB347, #FF4D2E)",
        filter: "blur(2px)",
        borderRadius: "62% 38% 54% 46% / 49% 60% 40% 51%",
        animation: "blob 10s ease-in-out infinite",
        opacity: .55,
      }} />
      <style>{`
        @keyframes blob {
          0%,100% { border-radius: 62% 38% 54% 46% / 49% 60% 40% 51%; transform: rotate(0deg);}
          50% { border-radius: 38% 62% 46% 54% / 60% 49% 51% 40%; transform: rotate(8deg);}
        }
      `}</style>
      <div style={{ position: "relative", textAlign: "center", zIndex: 2 }}>
        <SparkMascot mood="celebrating" size={180} />
        <div className="display" style={{ fontSize: 28, marginTop: 18, maxWidth: 280, color: "var(--ink)" }}>
          {mode === "login" ? "Welcome back, friend ✦" : "Plant your first habit ✦"}
        </div>
        <div style={{ fontSize: 13.5, color: "var(--ink-2)", marginTop: 8, maxWidth: 280 }}>
          {mode === "login" ? "Spark missed you. Let's keep the flame going." : "Tiny daily wins. Spark will cheer you on."}
        </div>
      </div>
    </div>

    {/* Right: form */}
    <div style={{ width: 460, padding: "48px 56px", display: "flex", flexDirection: "column", justifyContent: "center", background: "var(--surface)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(150deg, #FFB347, #FF4D2E)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Flame size={18} />
        </div>
        <span className="display" style={{ fontSize: 18 }}>habit.</span>
      </div>

      <div className="display" style={{ fontSize: 32 }}>{mode === "login" ? "Sign in" : "Create account"}</div>
      <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 6 }}>
        {mode === "login"
          ? <>New here? <span style={{ color: "var(--coral)", fontWeight: 700 }}>Create an account</span></>
          : <>Already a member? <span style={{ color: "var(--coral)", fontWeight: 700 }}>Sign in</span></>
        }
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 28 }}>
        <FloatLabel label="Email" value="sam@kara.studio" />
        <FloatLabel label="Password" value="••••••••••" type="password" rightIcon={<IconEye size={16} color="var(--ink-3)" />} />
        {mode === "register" && (
          <FloatLabel label="Timezone" value="America/Los_Angeles" rightIcon={<IconGlobe size={16} color="var(--ink-3)" />} />
        )}
      </div>

      {mode === "login" && (
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--ink-2)" }}>
            <span style={{ width: 16, height: 16, borderRadius: 5, background: "var(--coral)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TinyCheck size={10} />
            </span>
            Stay signed in
          </label>
          <span style={{ fontSize: 12.5, color: "var(--coral)", fontWeight: 600 }}>Forgot?</span>
        </div>
      )}

      <button className="btn btn-primary" style={{ marginTop: 24, padding: "14px 16px", justifyContent: "center", width: "100%", fontSize: 15 }}>
        {mode === "login" ? "Sign in" : "Create account"} <IconChevronRight size={16} color="white" />
      </button>

      <div style={{ marginTop: 18, fontSize: 11.5, color: "var(--ink-3)", textAlign: "center" }}>
        By signing in you agree to keep showing up ✨
      </div>
    </div>
  </div>
);

// Floating label input
const FloatLabel = ({ label, value, type = "text", rightIcon }) => (
  <div style={{
    position: "relative", border: "1.5px solid var(--line-strong)",
    borderRadius: 14, padding: "18px 14px 8px",
    background: "var(--surface)",
    transition: "border-color .2s, box-shadow .2s",
  }}>
    <label style={{
      position: "absolute", top: 6, left: 14, fontSize: 10.5,
      fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
      color: "var(--coral)",
    }}>{label}</label>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <input
        type={type === "password" ? "password" : "text"}
        defaultValue={value}
        style={{ flex: 1, border: 0, outline: 0, background: "transparent", fontSize: 14.5, fontFamily: "var(--ui)", color: "var(--ink)" }}
      />
      {rightIcon}
    </div>
  </div>
);

// ─────────────────── Create / Edit Habit Modal ───────────────────
const CreateModal = ({ step = 3 }) => (
  <div style={{
    width: "100%", height: "100%",
    background: "rgba(27,19,64,.45)",
    backdropFilter: "blur(14px)",
    display: "flex", alignItems: "center", justifyContent: "center", padding: 40,
  }}>
    <div className="card" style={{
      width: 760, padding: 28, display: "grid", gridTemplateColumns: "1fr 280px", gap: 24,
      borderRadius: 28, boxShadow: "var(--shadow-lg)",
    }}>
      {/* Form */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div className="display" style={{ fontSize: 22 }}>New habit</div>
            <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>Step {step} of 4 · Pick a vibe</div>
          </div>
          <button className="btn btn-ghost" style={{ padding: 8 }}><IconX size={18}/></button>
        </div>
        {/* Stepper */}
        <div style={{ display: "flex", gap: 4, marginBottom: 22 }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{
              height: 5, flex: 1, borderRadius: 999,
              background: i <= step ? "linear-gradient(90deg, #FFB347, #FF4D2E)" : "var(--surface-2)",
              transition: "background .3s",
            }} />
          ))}
        </div>

        {/* Name */}
        <div style={{ marginBottom: 18 }}>
          <FloatLabel label="Habit name" value="Read 20 pages" />
        </div>

        {/* Frequency segmented */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 8 }}>Frequency</div>
          <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2, width: "fit-content", position: "relative" }}>
            {["Daily", "Weekdays", "Custom"].map((f, i) => (
              <div key={f} style={{
                padding: "8px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700,
                background: i === 2 ? "linear-gradient(180deg, #FF8C70, var(--coral))" : "transparent",
                color: i === 2 ? "white" : "var(--ink-2)",
                boxShadow: i === 2 ? "var(--shadow-glow-coral)" : "none",
              }}>{f}</div>
            ))}
          </div>
        </div>

        {/* Custom days */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 8 }}>Days</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["M","T","W","T","F","S","S"].map((d, i) => {
              const on = i < 5;
              return (
                <div key={i} style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: on ? "linear-gradient(180deg, #FF8C70, var(--coral))" : "var(--surface-2)",
                  color: on ? "white" : "var(--ink-3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 13,
                  border: on ? "0" : "1px solid var(--line)",
                  boxShadow: on ? "var(--shadow-sm)" : "none",
                  cursor: "pointer",
                }}>{d}</div>
              );
            })}
          </div>
        </div>

        {/* Color swatches */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 8 }}>Vibe color</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["#FF7A59","#FBBF24","#34D399","#5EC2FF","#B388FF","#FB7185"].map((c, i) => (
              <div key={c} style={{
                width: 36, height: 36, borderRadius: "50%", background: c,
                boxShadow: i === 1 ? `0 0 0 3px var(--surface), 0 0 0 5px ${c}` : "var(--shadow-sm)",
                cursor: "pointer",
              }} />
            ))}
          </div>
        </div>

        {/* Emoji picker */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 8 }}>Emoji</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["📖","🧘","💧","🏃","✍️","🌱","☀️","🍎"].map((e, i) => (
              <div key={i} style={{
                width: 40, height: 40, borderRadius: 12,
                background: i === 0 ? "var(--coral-soft)" : "var(--surface-2)",
                border: i === 0 ? "1.5px solid var(--coral)" : "1px solid var(--line)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, cursor: "pointer",
              }}>{e}</div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button className="btn btn-ghost"><IconArrowLeft size={14}/> Back</button>
          <button className="btn btn-primary">Next <IconChevronRight size={14} color="white"/></button>
        </div>
      </div>

      {/* Live preview */}
      <div style={{ background: "var(--surface-2)", borderRadius: 22, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase" }}>Live preview</div>
        <div className="card" style={{ padding: 16, borderTop: "4px solid #FBBF24" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 22 }}>📖</div>
              <div className="display" style={{ fontSize: 16, marginTop: 4 }}>Read 20 pages</div>
              <div className="chip" style={{ marginTop: 6, padding: "3px 8px", fontSize: 10 }}>Weekdays</div>
            </div>
            <Flame size={22} />
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 14 }}>
            <div className="strip-cell miss" /><div className="strip-cell miss" /><div className="strip-cell miss" />
            <div className="strip-cell miss" /><div className="strip-cell miss" /><div className="strip-cell off" />
            <div className="strip-cell today" />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 8 }}>
          <SparkMascot mood="happy" size={42} />
          <div style={{ fontSize: 12, color: "var(--ink-2)" }}>"Let's grow this one together!"</div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────── Freeze Confirm Modal ───────────────────
const FreezeModal = () => (
  <div style={{
    width: "100%", height: "100%",
    background: "rgba(27,19,64,.55)",
    backdropFilter: "blur(14px)",
    display: "flex", alignItems: "center", justifyContent: "center", padding: 40,
    position: "relative", overflow: "hidden",
  }}>
    {/* falling snowflakes background */}
    {Array.from({ length: 14 }).map((_, i) => (
      <span key={i} style={{
        position: "absolute", top: 0, left: `${(i*7+12) % 100}%`,
        animation: `snowfall ${3 + (i % 5)}s ease-in infinite`,
        animationDelay: `${i * 0.25}s`,
        opacity: .55,
      }}>
        <Snowflake size={10 + (i % 4) * 4} />
      </span>
    ))}
    <div className="card" style={{
      width: 380, padding: 28, borderRadius: 26,
      background: "linear-gradient(160deg, #1A2B45 0%, #2A1F5C 100%)",
      borderColor: "rgba(94,194,255,.3)",
      color: "white",
      textAlign: "center",
      boxShadow: "0 30px 80px -20px rgba(94,194,255,.4)",
    }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <SparkMascot mood="frozen" size={120} />
      </div>
      <div className="display" style={{ fontSize: 24 }}>Use a freeze?</div>
      <div style={{ fontSize: 13.5, opacity: .85, marginTop: 8, lineHeight: 1.5 }}>
        Your 12-day streak on <b>Read 20 pages</b> stays alive. We'll mark today as a freeze day.
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
        <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center", color: "white" }}>Cancel</button>
        <button className="btn" style={{
          flex: 1, justifyContent: "center",
          background: "linear-gradient(180deg, #5EC2FF, #B388FF)",
          color: "white", boxShadow: "0 8px 24px -8px rgba(94,194,255,.6)",
        }}>Freeze it ❄</button>
      </div>
      <div style={{ marginTop: 14, fontSize: 11, opacity: .65 }}>You have <b>2</b> freezes left this month</div>
    </div>
  </div>
);

// ─────────────────── Celebration Overlay (longest streak beaten) ───────────────────
const CelebrationOverlay = () => (
  <div style={{
    width: "100%", height: "100%",
    background: "radial-gradient(60% 60% at 50% 50%, rgba(255,179,71,.45), rgba(27,19,64,.85))",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexDirection: "column", padding: 40, color: "white",
    position: "relative", overflow: "hidden",
  }}>
    {/* Confetti */}
    {Array.from({ length: 60 }).map((_, i) => {
      const colors = ["#FF7A59","#FFB347","#34D399","#B388FF","#FBBF24","#5EC2FF","#FB7185"];
      return (
        <span key={i} style={{
          position: "absolute",
          left: `${(i * 13 + 7) % 100}%`,
          top: `${50 + (i % 3) * 5}%`,
          width: 10, height: 14, background: colors[i % colors.length],
          borderRadius: 2,
          "--cx": `${(Math.random() - 0.5) * 600}px`,
          "--cy": `${-200 - Math.random() * 300}px`,
          "--cr": `${(Math.random() * 1080 - 360) | 0}deg`,
          animation: `confetti ${1.5 + Math.random() * 1.5}s ease-out infinite`,
          animationDelay: `${(i * 0.05) % 2}s`,
        }} />
      );
    })}

    <div style={{ position: "relative", textAlign: "center", zIndex: 2 }}>
      <SparkMascot mood="celebrating" size={180} />
      <div className="display" style={{ fontSize: 38, marginTop: 14, textShadow: "0 4px 24px rgba(0,0,0,.3)" }}>
        New personal best!
      </div>
      <div style={{
        display: "inline-flex", flexDirection: "column", alignItems: "center", marginTop: 18,
        padding: "16px 28px", borderRadius: 22,
        background: "linear-gradient(160deg, #FFD27A, #FF4D2E)",
        boxShadow: "0 24px 80px -20px rgba(255,77,46,.7)",
        animation: "spark-breathe 2s ease-in-out infinite",
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", opacity: .9 }}>Longest streak ever</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 4 }}>
          <div className="num display" style={{ fontSize: 88, lineHeight: 1, fontWeight: 700 }}>63</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>days</div>
        </div>
        <div style={{ fontSize: 12.5, marginTop: 4, opacity: .9 }}>Morning stretch · beat your old record of 62</div>
      </div>
      <button className="btn" style={{
        marginTop: 26, background: "white", color: "var(--ink)", padding: "12px 22px", fontSize: 14,
      }}>Keep the fire alive <IconSparkles size={14} /></button>
    </div>
  </div>
);

// ─────────────────── Empty state (Spark napping) ───────────────────
const EmptyState = () => (
  <div className="app bg-sunny" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 32, gap: 16 }}>
      {/* Hammock */}
      <div style={{ position: "relative", width: 240, height: 200 }}>
        <svg width="240" height="200" viewBox="0 0 240 200" style={{ position: "absolute", inset: 0 }}>
          {/* hammock */}
          <path d="M30 70 Q120 150 210 70" stroke="#B388FF" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".5" />
          <path d="M30 70 Q120 180 210 70" stroke="#B388FF" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".7" />
          {/* posts */}
          <line x1="30" y1="70" x2="30" y2="30" stroke="#1B1340" strokeWidth="3" strokeLinecap="round" opacity=".4" />
          <line x1="210" y1="70" x2="210" y2="30" stroke="#1B1340" strokeWidth="3" strokeLinecap="round" opacity=".4" />
        </svg>
        <div style={{ position: "absolute", left: 80, top: 60 }}>
          <SparkMascot mood="sleepy" size={100} />
        </div>
      </div>
      <div className="display" style={{ fontSize: 26, color: "var(--ink)" }}>Spark is napping ✦</div>
      <div style={{ fontSize: 14, color: "var(--ink-2)", maxWidth: 280 }}>Plant your first habit and wake up Spark. Tiny daily wins, big rewards.</div>
      <button className="btn btn-primary" style={{ padding: "12px 22px", marginTop: 8 }}>
        <IconPlus size={16} color="white" stroke={2.6} /> Plant my first habit
      </button>
    </div>
    <TabBar active="home" />
  </div>
);

// ─────────────────── Loading skeleton (mobile dashboard) ───────────────────
const LoadingState = () => (
  <div className="app bg-sunny" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <StatusBar />
    <div style={{ padding: "8px 22px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
      <SkeletonRect w={120} h={12} />
      <SkeletonRect w={260} h={28} />
      <SkeletonRect w={180} h={12} />
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: "24px 0" }}>
      <SkeletonRect w={210} h={210} r={999} />
    </div>
    <div style={{ display: "flex", gap: 8, padding: "0 22px 16px" }}>
      <SkeletonRect h={36} r={999} />
      <SkeletonRect h={36} r={999} />
      <SkeletonRect h={36} r={999} />
    </div>
    <div style={{ padding: "0 22px", display: "flex", flexDirection: "column", gap: 10 }}>
      {[0,1,2].map(i => (
        <div key={i} className="card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 14 }}>
          <SkeletonRect w={48} h={48} r={999} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
            <SkeletonRect h={14} w="60%" />
            <SkeletonRect h={10} w="40%" />
          </div>
          <SkeletonRect w={36} h={36} r={999} />
        </div>
      ))}
    </div>
    <TabBar active="home" />
  </div>
);

// ─────────────────── Reminders drawer ───────────────────
const ReminderDrawer = () => (
  <div style={{
    width: "100%", height: "100%",
    background: "rgba(27,19,64,.4)",
    backdropFilter: "blur(10px)",
    display: "flex", alignItems: "stretch", justifyContent: "flex-end",
  }}>
    <div style={{
      width: 380, background: "var(--surface)",
      padding: 24, display: "flex", flexDirection: "column", gap: 18,
      boxShadow: "var(--shadow-lg)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".08em" }}>Morning stretch</div>
          <div className="display" style={{ fontSize: 22, marginTop: 2 }}>Reminders</div>
        </div>
        <button className="btn btn-ghost" style={{ padding: 8 }}><IconX size={18}/></button>
      </div>

      <div className="card" style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Notifications</div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>Push at the times below</div>
        </div>
        <div className="switch on" style={{ width: 56, height: 32 }} />
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10 }}>Times</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <ReminderTimeChip time="7:00 AM" onDelete={() => {}} />
          <ReminderTimeChip time="12:30 PM" onDelete={() => {}} />
          <ReminderTimeChip time="9:00 PM" onDelete={() => {}} />
          <div className="chip" style={{ background: "transparent", border: "1.5px dashed var(--line-strong)", color: "var(--ink-3)", cursor: "pointer" }}>
            <IconPlus size={12} stroke={2.4} /> add time
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10 }}>Message</div>
        <div className="card" style={{ padding: 14, fontSize: 13.5, color: "var(--ink-2)", fontStyle: "italic" }}>
          "Time to stretch! 🧘 Your future self says thanks."
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <button className="btn btn-primary" style={{ justifyContent: "center", padding: "12px" }}>Save reminders</button>
    </div>
  </div>
);

// ─────────────────── Toast stack ───────────────────
const ToastStack = () => (
  <div style={{
    width: "100%", height: "100%",
    background: "var(--bg)",
    padding: 28,
    display: "flex", flexDirection: "column", gap: 12, alignItems: "center",
  }}>
    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 4 }}>Toast states</div>
    <Toast kind="error" title="Already checked in today" body="Come back tomorrow for the next one ✦" duration={6} />
    <Toast kind="success" title="Nice! Streak's up to 13 🔥" body="Read 20 pages · 13 day streak" duration={6} />
    <Toast kind="warning" title="2 habits at risk before midnight" duration={6} />
    <Toast kind="info" title="Freeze used on Drink 8 glasses" body="Your 3-day streak is safe ❄" duration={6} />
  </div>
);

Object.assign(window, { AuthScreen, FloatLabel, CreateModal, FreezeModal, CelebrationOverlay, EmptyState, LoadingState, ReminderDrawer, ToastStack });
