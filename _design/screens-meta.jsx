// Style guide + Motion spec pages.

// ─────────────────── Style Guide ───────────────────
const StyleGuide = () => (
  <div className="app" style={{ width: "100%", height: "100%", padding: 40, overflow: "hidden", display: "flex", flexDirection: "column", gap: 24 }}>
    <div>
      <div className="display" style={{ fontSize: 32 }}>Habit · style guide</div>
      <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 4 }}>Tokens, type, components — the visual vocabulary at a glance.</div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1, minHeight: 0 }}>
      {/* Colors */}
      <div className="card" style={{ padding: 22 }}>
        <SectionTitle title="Palette" sub="Coral primary, fire & ice gradient pairs, ink on warm cream" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 14 }}>
          <Swatch color="#FF7A59" label="Coral" hex="#FF7A59" />
          <Swatch color="#1B1340" label="Ink" hex="#1B1340" />
          <Swatch color="#FAF6EE" label="Cream" hex="#FAF6EE" border />
          <Swatch color="#34D399" label="Success" hex="#34D399" />
          <Swatch color="#FBBF24" label="Warning" hex="#FBBF24" />
          <Swatch color="#FB7185" label="Danger" hex="#FB7185" />
          <Swatch color="#5EC2FF" label="Ice 1" hex="#5EC2FF" />
          <Swatch color="#B388FF" label="Ice 2" hex="#B388FF" />
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
          <GradientRow label="Fire" gradient="linear-gradient(90deg, #FFB347, #FF7A59, #FF4D2E)" />
          <GradientRow label="Ice" gradient="linear-gradient(90deg, #5EC2FF, #B388FF)" />
          <GradientRow label="Sunny" gradient="linear-gradient(90deg, #FFE7D6, #ECE0FF, #D8F4E4)" />
        </div>
      </div>

      {/* Type */}
      <div className="card" style={{ padding: 22 }}>
        <SectionTitle title="Type" sub="Fraunces display · Inter UI · Space Grotesk for streaks" />
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase" }}>Display · Fraunces</div>
            <div className="display" style={{ fontSize: 44, marginTop: 4 }}>Good morning ✦</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase" }}>UI · Inter</div>
            <div style={{ fontSize: 22, marginTop: 4 }}>Plant your first habit</div>
            <div style={{ fontSize: 13, marginTop: 2, color: "var(--ink-2)" }}>13.5px body · 1.45 line-height</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase" }}>Numbers · Space Grotesk · tabular</div>
            <div className="num display fire-text" style={{ fontSize: 64, fontWeight: 700, lineHeight: 1, marginTop: 6 }}>47 ·12 · 3</div>
          </div>
        </div>
      </div>

      {/* Components */}
      <div className="card" style={{ padding: 22, gridColumn: "span 2" }}>
        <SectionTitle title="Components" sub="The instruments — checks, chips, mascot, rings" />
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
          <ComponentCell label="Idle check">
            <CheckInButton state="idle" size={56} />
          </ComponentCell>
          <ComponentCell label="Done check">
            <CheckInButton state="done" size={56} />
          </ComponentCell>
          <ComponentCell label="Liquid fill">
            <LiquidCheck size={56} filled />
          </ComponentCell>
          <ComponentCell label="Ring">
            <CompletionRing value={0.66} size={90} stroke={10} animate={false} />
          </ComponentCell>

          <ComponentCell label="Streak (intense)">
            <StreakStat count={12} intense label="" size={28} />
          </ComponentCell>
          <ComponentCell label="Freeze chip">
            <FreezeChip count={2} />
          </ComponentCell>
          <ComponentCell label="Mini strip">
            <MiniStrip days={["done","done","done","miss","freeze","done","today"]} />
          </ComponentCell>
          <ComponentCell label="Day toggles">
            <div style={{ display: "flex", gap: 4 }}>
              {["M","T","W","T","F"].map((d, i) => (
                <div key={i} style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: i < 3 ? "linear-gradient(180deg, #FF8C70, var(--coral))" : "var(--surface-2)",
                  color: i < 3 ? "white" : "var(--ink-3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 11,
                }}>{d}</div>
              ))}
            </div>
          </ComponentCell>

          <ComponentCell label="Primary button">
            <button className="btn btn-primary" style={{ fontSize: 12.5 }}>Check in</button>
          </ComponentCell>
          <ComponentCell label="Soft button">
            <button className="btn btn-soft" style={{ fontSize: 12.5 }}>Edit</button>
          </ComponentCell>
          <ComponentCell label="Switch">
            <div className="switch on" />
          </ComponentCell>
          <ComponentCell label="Spark moods">
            <div style={{ display: "flex", gap: 4 }}>
              <SparkMascot mood="happy" size={42} breathing={false} />
              <SparkMascot mood="sleepy" size={42} breathing={false} />
              <SparkMascot mood="worried" size={42} breathing={false} />
              <SparkMascot mood="frozen" size={42} breathing={false} />
              <SparkMascot mood="celebrating" size={42} breathing={false} />
            </div>
          </ComponentCell>
        </div>
      </div>
    </div>
  </div>
);

const SectionTitle = ({ title, sub }) => (
  <div>
    <div className="display" style={{ fontSize: 20 }}>{title}</div>
    <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{sub}</div>
  </div>
);

const Swatch = ({ color, label, hex, border }) => (
  <div>
    <div style={{
      height: 56, borderRadius: 14, background: color,
      border: border ? "1px solid var(--line)" : "0",
      boxShadow: "var(--shadow-sm)",
    }} />
    <div style={{ fontSize: 12, fontWeight: 600, marginTop: 6 }}>{label}</div>
    <div className="num" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>{hex}</div>
  </div>
);

const GradientRow = ({ label, gradient }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <div style={{ width: 80, fontSize: 11, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".08em" }}>{label}</div>
    <div style={{ height: 28, flex: 1, borderRadius: 999, background: gradient }} />
  </div>
);

const ComponentCell = ({ label, children }) => (
  <div style={{ background: "var(--surface-2)", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, minHeight: 110 }}>
    {children}
    <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</div>
  </div>
);

// ─────────────────── Motion Spec ───────────────────
const MotionSpec = () => {
  const items = [
    { name: "Page transitions", trigger: "Route change list → detail", behavior: "Shared-layout morph — habit card title and color expand into hero header. Card lifts 8px, then unfolds.", easing: "Spring · stiffness 220, damping 24", dur: "550ms" },
    { name: "Check-in press", trigger: "Tap idle check", behavior: "Scale 1 → 0.9 → bounce to 1.05 → settle. Liquid fills bottom→top. Confetti burst (12 pieces, radial). Streak number rolls up by 1.", easing: "Spring · stiff 380, damp 18", dur: "900ms" },
    { name: "Streak idle pulse", trigger: "Card mount, then loop", behavior: "Flame scales 1 → 1.03 every 1.4s. Tabular number breathes 0.99 → 1.01.", easing: "Sine in-out", dur: "1.4s loop" },
    { name: "At-risk wobble", trigger: "streak_at_risk === true", behavior: "Card rotates -0.6° ↔ 0.6° with amber halo (4px shadow). Flame flickers at 2× speed.", easing: "Ease-in-out", dur: "2.6s loop" },
    { name: "Freeze used", trigger: "POST freeze success", behavior: "Snowflake falls diagonally across card (top → bottom-right). Card tints icy blue for 1.2s, then fades back to surface.", easing: "Cubic-bezier(.25,.8,.25,1)", dur: "3s" },
    { name: "Heatmap pop-in", trigger: "Detail view mount", behavior: "Each dot scales 0.3 → 1.15 → 1 in turn, staggered 50ms.", easing: "Spring · stiff 320, damp 22", dur: "~5s total" },
    { name: "Card hover", trigger: "Pointer over habit card", behavior: "Translate Y -4px, mouse-parallax tilt ±2° based on cursor.", easing: "Spring · stiff 200, damp 26", dur: "200ms" },
    { name: "Sidebar pill", trigger: "Switch active route", behavior: "Background pill morphs via layoutId between rows.", easing: "Spring · stiff 300, damp 28", dur: "320ms" },
    { name: "Mascot breathe", trigger: "Always", behavior: "Spark translates Y 0 ↔ -4 and scales 1 ↔ 1.03.", easing: "Ease-in-out", dur: "3.4s loop" },
    { name: "Skeleton shimmer", trigger: "Loading", behavior: "Diagonal highlight band sweeps L → R at 115° across cards.", easing: "Linear", dur: "1.8s loop" },
    { name: "Toast", trigger: "Mutation response", behavior: "Slide in from top with overshoot, progress bar shrinks left → 0 to auto-dismiss.", easing: "Spring · stiff 260, damp 22", dur: "Slide 350ms · bar 4s" },
    { name: "Celebration", trigger: "longest_streak beaten", behavior: "Fullscreen radial glow fades in, badge scales 0 → 1.1 → 1, layered confetti (60 pieces) launches upward in 3 waves, Spark dances.", easing: "Spring + linear easing", dur: "3.5s" },
    { name: "FAB pulse", trigger: "Idle on Habits", behavior: "Soft glow 0 → 12px every 2.4s.", easing: "Ease-in-out", dur: "2.4s loop" },
  ];

  return (
    <div className="app" style={{ width: "100%", height: "100%", padding: 40, overflow: "hidden", display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div className="display" style={{ fontSize: 30 }}>Motion · spec</div>
        <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 4 }}>Trigger → behavior → easing → duration. Spring-first; linear used sparingly.</div>
      </div>
      <div style={{ flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start" }}>
        {items.map((m, i) => (
          <div key={i} className="card" style={{ padding: 14, display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "flex-start" }}>
            <div className="num display" style={{ fontSize: 22, fontWeight: 700, color: "var(--ink-3)", lineHeight: 1, width: 32 }}>{String(i+1).padStart(2,"0")}</div>
            <div>
              <div className="display" style={{ fontSize: 15 }}>{m.name}</div>
              <div style={{ fontSize: 11.5, color: "var(--coral)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginTop: 2 }}>{m.trigger}</div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.4 }}>{m.behavior}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                <span className="chip" style={{ padding: "3px 8px", fontSize: 10.5 }}>{m.easing}</span>
                <span className="chip" style={{ padding: "3px 8px", fontSize: 10.5 }}>{m.dur}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { StyleGuide, MotionSpec });
