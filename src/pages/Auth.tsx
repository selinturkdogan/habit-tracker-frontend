import { FormEvent, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { SparkMascot } from "../components/Spark";
import { Flame } from "../components/Icons";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { login, register } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password, timezone);
      }
      const target = (loc.state as { from?: string } | null)?.from ?? "/";
      nav(target, { replace: true });
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-shell">
      <aside className="auth-aside bg-sunny">
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <SparkMascot mood={mode === "login" ? "happy" : "celebrating"} size={200} />
          <div className="display" style={{ fontSize: 38, color: "var(--ink)", maxWidth: 380, lineHeight: 1.1 }}>
            {mode === "login" ? "Welcome back" : "Let's plant your first habit"}
          </div>
          <div style={{ fontSize: 15, color: "var(--ink-2)", maxWidth: 360 }}>
            {mode === "login"
              ? "Spark missed you. Your streaks are right where you left them."
              : "Tiny consistent steps. Spark will be cheering you on every day."}
          </div>
        </div>
      </aside>

      <section className="auth-form-wrap">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: "linear-gradient(150deg, #FFB347, #FF4D2E)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "var(--shadow-glow-coral)",
              }}
            >
              <Flame size={20} />
            </div>
            <span className="display" style={{ fontSize: 22 }}>habit.</span>
          </div>

          <div className="display" style={{ fontSize: 28 }}>
            {mode === "login" ? "Sign in" : "Create your account"}
          </div>
          <div className="muted">
            {mode === "login" ? "New here?" : "Already have an account?"}{" "}
            <Link to={mode === "login" ? "/register" : "/login"} style={{ color: "var(--coral)", fontWeight: 600 }}>
              {mode === "login" ? "Create an account" : "Sign in"}
            </Link>
          </div>

          <div className="field">
            <label className="field-label">Email</label>
            <input
              className="input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoFocus
            />
          </div>

          <div className="field">
            <label className="field-label">Password</label>
            <input
              className="input"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {mode === "register" && (
            <div className="field">
              <label className="field-label">Timezone</label>
              <input
                className="input"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                placeholder="Europe/Istanbul"
              />
              <span className="muted">We detected yours, but you can change it.</span>
            </div>
          )}

          {error && (
            <div
              style={{
                background: "rgba(251,113,133,.12)",
                color: "var(--danger)",
                borderRadius: 12,
                padding: "10px 14px",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "..." : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>
      </section>
    </div>
  );
}
