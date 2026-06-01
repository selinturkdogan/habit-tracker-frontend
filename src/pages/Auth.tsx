import { FormEvent, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import * as api from "../api/mock";
import { SparkMascot } from "../components/Spark";
import { Flame } from "../components/Icons";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { login, register } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [timezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // 2FA step
  const [step, setStep] = useState<"credentials" | "totp">("credentials");
  const [tempToken, setTempToken] = useState<string>("");
  const [totpCode, setTotpCode] = useState("");

  const target = (loc.state as { from?: string } | null)?.from ?? "/";

  const handleCredentials = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "register") {
        await register(email, password, timezone);
        nav(target, { replace: true });
      } else {
        const res = await login(email, password);
        if (res.requires_2fa && res.temp_token) {
          setTempToken(res.temp_token);
          setStep("totp");
        } else {
          nav(target, { replace: true });
        }
      }
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const handleTotp = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await api.validate2fa(tempToken, totpCode);
      // store the returned token + update user in context via page reload
      localStorage.setItem("habit-tracker-token", res.access_token);
      nav(target, { replace: true });
      window.location.reload(); // refresh context with new user
    } catch (err: any) {
      setError(err?.message ?? "Invalid code");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-shell">
      <aside className="auth-aside bg-sunny">
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <SparkMascot mood={step === "totp" ? "worried" : mode === "login" ? "happy" : "celebrating"} size={200} />
          <div className="display" style={{ fontSize: 38, color: "var(--ink)", maxWidth: 380, lineHeight: 1.1 }}>
            {step === "totp"
              ? "One more step"
              : mode === "login"
              ? "Welcome back"
              : "Let's plant your first habit"}
          </div>
          <div style={{ fontSize: 15, color: "var(--ink-2)", maxWidth: 360 }}>
            {step === "totp"
              ? "Open your authenticator app and enter the 6-digit code."
              : mode === "login"
              ? "Spark missed you. Your streaks are right where you left them."
              : "Tiny consistent steps. Spark will be cheering you on every day."}
          </div>
        </div>
      </aside>

      <section className="auth-form-wrap">
        {step === "totp" ? (
          <form className="auth-card" onSubmit={handleTotp}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(150deg, #FFB347, #FF4D2E)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-glow-coral)" }}>
                <Flame size={20} />
              </div>
              <span className="display" style={{ fontSize: 22 }}>habit.</span>
            </div>

            <div className="display" style={{ fontSize: 28 }}>Two-Factor Auth</div>
            <div className="muted">Enter the 6-digit code from your authenticator app.</div>

            <div className="field">
              <label className="field-label">Authenticator Code</label>
              <input
                className="input"
                type="text"
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                required
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                autoFocus
                style={{ letterSpacing: "0.4em", fontSize: 24, textAlign: "center" }}
              />
            </div>

            {error && (
              <div style={{ background: "rgba(251,113,133,.12)", color: "var(--danger)", borderRadius: 12, padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block" disabled={busy || totpCode.length !== 6}>
              {busy ? "Verifying..." : "Verify"}
            </button>
            <button type="button" className="btn btn-soft btn-block" onClick={() => { setStep("credentials"); setError(null); setTotpCode(""); }}>
              ← Back to sign in
            </button>
          </form>
        ) : (
          <form className="auth-card" onSubmit={handleCredentials}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(150deg, #FFB347, #FF4D2E)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-glow-coral)" }}>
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
              <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoFocus />
            </div>

            <div className="field">
              <label className="field-label">Password</label>
              <input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>

            {error && (
              <div style={{ background: "rgba(251,113,133,.12)", color: "var(--danger)", borderRadius: 12, padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
              {busy ? "..." : mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
