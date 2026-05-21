// Desktop screens (1280 wide w/ sidebar). Dashboard, Habits, Detail.

// ─────────────────── Desktop Dashboard ───────────────────
const DesktopDashboard = ({ atRisk = false }) => (
  <>
    <Sidebar active="home" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }} className="bg-sunny">
      <TopBar
        title={<span>Hey Sam, <span className="fire-text">good morning ✦</span></span>}
        sub={atRisk ? "Tuesday, May 21 · 1 habit needs you before midnight" : "Tuesday, May 21 · 3 habits waiting for you ✨"}
        right={
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-ghost" style={{ padding: "8px 12px" }}><IconSearch size={16}/> Search</button>
            <button className="btn btn-primary"><IconPlus size={16} color="white" stroke={2.6} /> New habit</button>
          </div>
        }
      />

      <div style={{ flex: 1, padding: "28px 32px", display: "grid", gridTemplateColumns: "360px 1fr", gap: 24, overflow: "hidden" }}>
        {/* Left: ring + chips */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <CompletionRing value={0.66} size={240} stroke={22} label="today" sublabel="2 of 3 done" />
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <div className="chip"><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399" }} /> 2 done</div>
              <div className="chip" style={{ background: "rgba(251,191,36,.15)", borderColor: "rgba(251,191,36,.4)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--warning)" }} /> 1 left
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div className="card" style={{ padding: 16 }}>
              <Flame size={20} intense />
              <div className="num display fire-text" style={{ fontSize: 30, fontWeight: 700, marginTop: 6, lineHeight: 1 }}>4</div>
              <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600 }}>active streaks</div>
            </div>
            <div className="card" style={{ padding: 16 }}>
              <IconTrophy size={20} color="#FBBF24" />
              <div className="num display" style={{ fontSize: 30, fontWeight: 700, marginTop: 6, lineHeight: 1, color: "var(--warning)" }}>62</div>
              <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600 }}>longest ever</div>
            </div>
            <div className="card" style={{ padding: 16, gridColumn: "span 2",
              background: "linear-gradient(135deg, rgba(94,194,255,.12), rgba(179,136,255,.12))",
              borderColor: "rgba(94,194,255,.3)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Snowflake size={22} spin />
                <div style={{ flex: 1 }}>
                  <div className="num display ice-text" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>2 freezes</div>
                  <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, marginTop: 2 }}>save a streak when you miss</div>
                </div>
                <button className="btn btn-soft" style={{ padding: "8px 12px", fontSize: 12 }}>Use</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: today list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div className="display" style={{ fontSize: 20 }}>Today</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>4 habits</div>
          </div>

          {atRisk && (
            <div className="card halo-amber" style={{ padding: 18, display: "flex", alignItems: "center", gap: 18, borderLeft: "5px solid #FBBF24" }}>
              <LiquidCheck size={56} filled={false} />
              <div style={{ flex: 1 }}>
                <div className="display" style={{ fontSize: 18 }}>Read 20 pages</div>
                <div style={{ fontSize: 12, color: "var(--warning)", fontWeight: 700, marginTop: 2 }}>● At risk · before midnight</div>
              </div>
              <StreakStat count={12} intense size={28} label="" />
              <button className="btn btn-ghost" style={{ padding: 8 }}><IconChevronRight size={18} /></button>
            </div>
          )}

          <div className="card" style={{ padding: 18, display: "flex", alignItems: "center", gap: 18, borderLeft: "5px solid #34D399" }}>
            <LiquidCheck size={56} filled />
            <div style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 18, opacity: .6, textDecoration: "line-through" }}>Morning stretch</div>
              <div style={{ fontSize: 12, color: "var(--success)", fontWeight: 600, marginTop: 2 }}>Done · 7:42am</div>
            </div>
            <StreakStat count={47} size={28} label="" />
            <button className="btn btn-ghost" style={{ padding: 8 }}><IconChevronRight size={18} /></button>
          </div>

          <div className="card" style={{ padding: 18, display: "flex", alignItems: "center", gap: 18, borderLeft: "5px solid #5EC2FF" }}>
            <LiquidCheck size={56} filled />
            <div style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 18, opacity: .6, textDecoration: "line-through" }}>Drink 8 glasses</div>
              <div style={{ fontSize: 12, color: "var(--success)", fontWeight: 600, marginTop: 2 }}>Done · 9:18am</div>
            </div>
            <StreakStat count={3} size={28} label="" />
            <button className="btn btn-ghost" style={{ padding: 8 }}><IconChevronRight size={18} /></button>
          </div>

          <div className="card" style={{ padding: 18, display: "flex", alignItems: "center", gap: 18, borderLeft: "5px solid #B388FF" }}>
            <LiquidCheck size={56} filled={false} />
            <div style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 18 }}>Meditate 10 min</div>
              <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>Reminder · 8:30pm</div>
            </div>
            <StreakStat count={1} size={28} label="" />
            <button className="btn btn-ghost" style={{ padding: 8 }}><IconChevronRight size={18} /></button>
          </div>

          <div style={{ flex: 1 }} />

          {/* Spark says */}
          <div style={{
            padding: 18, borderRadius: 22,
            background: "linear-gradient(120deg, rgba(255,179,71,.18), rgba(179,136,255,.18))",
            border: "1px dashed rgba(255,122,89,.45)",
            display: "flex", alignItems: "center", gap: 16,
          }}>
            <SparkMascot mood="happy" size={70} />
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--ink-3)" }}>Spark</div>
              <div className="display" style={{ fontSize: 17, marginTop: 2 }}>You're 1 habit away from a perfect day ✨</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

// ─────────────────── Desktop Habits (bento) ───────────────────
const DesktopHabits = () => (
  <>
    <Sidebar active="habits" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg)" }}>
      <TopBar
        title="Habits"
        sub="4 active · 1 at risk"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2, position: "relative" }}>
              {["All", "Active", "At risk"].map((f, i) => (
                <div key={f} style={{
                  padding: "8px 14px", borderRadius: 999, fontSize: 12.5, fontWeight: 700,
                  background: i === 0 ? "var(--surface)" : "transparent",
                  color: i === 0 ? "var(--coral)" : "var(--ink-2)",
                  boxShadow: i === 0 ? "var(--shadow-sm)" : "none",
                  position: "relative",
                }}>{f}{i === 2 && <span style={{ marginLeft: 4, opacity: .8 }}>·1</span>}</div>
              ))}
            </div>
            <button className="btn btn-primary"><IconPlus size={16} color="white" stroke={2.6} /> New habit</button>
          </div>
        }
      />
      <div style={{ flex: 1, padding: 32, overflow: "hidden", display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoRows: "minmax(180px, auto)",
        gap: 18,
      }}>
        <div style={{ gridRow: "span 2" }}>
          <HabitCard size="tall" title="Read 20 pages" freq="Daily" streak={12} color="#FBBF24" atRisk intenseFlame
            days={["done","done","done","miss","done","done","today"]} />
        </div>
        <HabitCard title="Morning stretch" freq="Daily" streak={47} color="#34D399"
          days={["done","done","done","done","done","done","done"]} />
        <HabitCard title="Drink 8 glasses" freq="Daily" streak={3} color="#5EC2FF" freezeUsedToday
          days={["done","miss","done","done","freeze","done","done"]} />
        <HabitCard size="tall" title="Meditate 10 min" freq="Mon–Fri" streak={1} color="#B388FF"
          days={["done","off","off","done","done","miss","today"]} />
        {/* Plant a habit empty slot */}
        <div className="card" style={{
          padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 10, border: "2px dashed var(--line-strong)", background: "transparent",
          color: "var(--ink-3)", cursor: "pointer", textAlign: "center",
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: "50%",
            background: "linear-gradient(180deg, #FF8C70, #FF5E3A)",
            color: "white", display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "var(--shadow-glow-coral)",
          }}><IconPlus size={22} stroke={2.4} /></div>
          <div className="display" style={{ fontSize: 15, color: "var(--ink)" }}>Plant a habit</div>
          <div style={{ fontSize: 12 }}>What do you want to do every day?</div>
        </div>
      </div>
    </div>
  </>
);

// ─────────────────── Desktop Habit Detail ───────────────────
const DesktopDetail = () => (
  <>
    <Sidebar active="habits" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg)" }}>
      {/* Hero gradient header */}
      <div style={{
        background: "linear-gradient(135deg, #FFD27A 0%, #FF7A59 50%, #FF4D2E 100%)",
        padding: "24px 32px 32px",
        color: "white", position: "relative", overflow: "hidden",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, opacity: .9, fontSize: 13, fontWeight: 600 }}>
          <IconArrowLeft size={16} color="white" /> Habits <span>·</span> Morning stretch
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
          <div>
            <div className="display" style={{ fontSize: 42, lineHeight: 1 }}>Morning stretch</div>
            <div style={{ fontSize: 14, opacity: .9, marginTop: 6 }}>10 minutes, before coffee · Daily</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 12 }}>
            {/* rising flames behind number */}
            <div style={{ position: "absolute", bottom: 70, left: 20, opacity: .55 }}><Flame size={20} intense /></div>
            <div style={{ position: "absolute", bottom: 90, right: 14, opacity: .35 }}><Flame size={14} /></div>
            <div style={{ textAlign: "center" }}>
              <div className="num display" style={{ fontSize: 86, lineHeight: 1, fontWeight: 700 }}>47</div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", opacity: .9 }}>day streak</div>
            </div>
            <Flame size={56} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1, padding: "26px 32px", overflow: "hidden",
        display: "grid", gridTemplateColumns: "1fr 360px", gap: 24,
      }}>
        {/* Heatmap col */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <div>
                <div className="display" style={{ fontSize: 18 }}>Last 90 days</div>
                <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>78 / 90 completed · 87%</div>
              </div>
              <div style={{ display: "flex", gap: 14, fontSize: 11.5, color: "var(--ink-3)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span className="strip-cell done" style={{ width: 10, height: 10 }} /> done</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span className="strip-cell freeze" style={{ width: 10, height: 10 }} /> freeze</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span className="strip-cell miss" style={{ width: 10, height: 10 }} /> missed</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, border: "1.5px dashed var(--line-strong)", borderRadius: 3 }} /> off</span>
              </div>
            </div>
            <CalendarHeatmap cols={18} rows={5} cellSize={22} gap={6} />
          </div>

          {/* Stat trio */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div className="card" style={{ padding: 18 }}>
              <Flame size={26} intense />
              <div className="num display fire-text" style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>47</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 600 }}>current streak</div>
            </div>
            <div className="card" style={{ padding: 18 }}>
              <IconTrophy size={26} color="#FBBF24" />
              <div className="num display" style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--warning)" }}>62</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 600 }}>longest ever</div>
            </div>
            <div className="card" style={{ padding: 18,
              background: "linear-gradient(135deg, rgba(94,194,255,.12), rgba(179,136,255,.12))",
              borderColor: "rgba(94,194,255,.3)",
            }}>
              <Snowflake size={26} spin />
              <div className="num display ice-text" style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>2</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontWeight: 600 }}>freeze tokens</div>
            </div>
          </div>
        </div>

        {/* Right rail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          <button style={{
            border: 0, cursor: "pointer", width: "100%",
            background: "linear-gradient(180deg, #FF8C70, #FF5E3A)",
            color: "white", padding: "16px 18px", borderRadius: 18,
            fontFamily: "var(--display)", fontSize: 17, fontWeight: 600,
            boxShadow: "var(--shadow-glow-coral)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>Check in for today <IconChevronRight size={18} color="white"/></button>

          <div className="card" style={{ padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div className="display" style={{ fontSize: 16 }}>Reminders</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>"Time to stretch! 🧘"</div>
              </div>
              <div className="switch on" />
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <ReminderTimeChip time="7:00 AM" onDelete={() => {}} />
              <ReminderTimeChip time="12:30 PM" onDelete={() => {}} />
              <div className="chip" style={{
                background: "transparent", border: "1.5px dashed var(--line-strong)",
                color: "var(--ink-3)", cursor: "pointer",
              }}>
                <IconPlus size={12} stroke={2.4} /> add time
              </div>
            </div>
          </div>

          <div className="card" style={{
            padding: 18,
            background: "linear-gradient(135deg, rgba(94,194,255,.10), rgba(179,136,255,.10))",
            borderColor: "rgba(94,194,255,.3)",
          }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <Snowflake size={26} />
              <div style={{ flex: 1 }}>
                <div className="display" style={{ fontSize: 16 }}>Use a freeze?</div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>Skip today without breaking your streak. 2 tokens left.</div>
              </div>
            </div>
            <button className="btn" style={{
              marginTop: 12, width: "100%", justifyContent: "center",
              background: "linear-gradient(180deg, #5EC2FF, #B388FF)",
              color: "white", boxShadow: "0 8px 24px -8px rgba(94,194,255,.5)",
            }}>Freeze today</button>
          </div>
        </div>
      </div>
    </div>
  </>
);

Object.assign(window, { DesktopDashboard, DesktopHabits, DesktopDetail });
