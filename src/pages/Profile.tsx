import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import * as api from "../api/mock";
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
  const { user, logout, updateUser, refreshMe } = useAuth();
  const nav = useNavigate();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") ?? "light";
  });
  const [tz, setTz] = useState(user?.timezone ?? "UTC");
  const [saving, setSaving] = useState(false);

  // 2FA state
  const [twoFaStep, setTwoFaStep] = useState<"idle" | "setup" | "verify" | "disable">("idle");
  const [qrCode, setQrCode] = useState<string>("");
  const [backupSecret, setBackupSecret] = useState<string>("");
  const [totpCode, setTotpCode] = useState("");
  const [twoFaError, setTwoFaError] = useState<string | null>(null);
  const [twoFaBusy, setTwoFaBusy] = useState(false);
  const [twoFaMsg, setTwoFaMsg] = useState<string | null>(null);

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

  // ── 2FA handlers ──────────────────────────────────────────────────────────

  const startEnable2fa = async () => {
    setTwoFaError(null);
    setTwoFaBusy(true);
    try {
      const res = await api.enable2fa();
      setQrCode(res.qr_code);
      setBackupSecret(res.secret);
      setTwoFaStep("setup");
    } catch (err: any) {
      setTwoFaError(err.message);
    } finally {
      setTwoFaBusy(false);
    }
  };

  const handleVerifySetup = async (e: FormEvent) => {
    e.preventDefault();
    setTwoFaError(null);
    setTwoFaBusy(true);
    try {
      await api.verifySetup2fa(totpCode);
      await refreshMe();
      setTwoFaStep("idle");
      setTotpCode("");
      setQrCode("");
      setTwoFaMsg("2FA enabled successfully! Your account is now protected.");
      setTimeout(() => setTwoFaMsg(null), 5000);
    } catch (err: any) {
      setTwoFaError(err.message);
    } finally {
      setTwoFaBusy(false);
    }
  };

  const handleDisable2fa = async (e: FormEvent) => {
    e.preventDefault();
    setTwoFaError(null);
    setTwoFaBusy(true);
    try {
      await api.disable2fa(totpCode);
      await refreshMe();
      setTwoFaStep("idle");
      setTotpCode("");
      setTwoFaMsg("2FA disabled.");
      setTimeout(() => setTwoFaMsg(null), 4000);
    } catch (err: any) {
      setTwoFaError(err.message);
    } finally {
      setTwoFaBusy(false);
    }
  };

  return (
    <div className="page" style={{ paddingBottom: 120 }}>
      <div className="display" style={{ fontSize: 32 }}>Profile</div>

      {/* User card */}
      <div className="card noise" style={{ padding: 28, display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, #FF7A59, #B388FF)", color: "white", fontWeight: 700, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-md)" }}>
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

      {/* Preferences */}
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
            <button className="btn btn-soft" onClick={saveTz} disabled={saving || tz === user?.timezone}>Save</button>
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

      {/* Two-Factor Authentication */}
      <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="display" style={{ fontSize: 18 }}>Two-Factor Authentication</div>
            <div className="muted" style={{ marginTop: 4 }}>
              {user?.otp_enabled ? "🔐 2FA is active — your account is protected." : "Add an extra layer of security with Google Authenticator."}
            </div>
          </div>
          {user?.otp_enabled ? (
            <span style={{ background: "rgba(52,211,153,.15)", color: "#34D399", borderRadius: 8, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>ENABLED</span>
          ) : (
            <span style={{ background: "var(--surface-2)", color: "var(--ink-2)", borderRadius: 8, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>OFF</span>
          )}
        </div>

        {twoFaMsg && (
          <div style={{ background: "rgba(52,211,153,.12)", color: "#34D399", borderRadius: 12, padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>
            {twoFaMsg}
          </div>
        )}

        {/* Idle state */}
        {twoFaStep === "idle" && (
          user?.otp_enabled ? (
            <button className="btn btn-soft" style={{ color: "var(--danger)", alignSelf: "flex-start" }} onClick={() => { setTwoFaStep("disable"); setTwoFaError(null); setTotpCode(""); }}>
              Disable 2FA
            </button>
          ) : (
            <button className="btn btn-soft" style={{ alignSelf: "flex-start" }} onClick={startEnable2fa} disabled={twoFaBusy}>
              {twoFaBusy ? "Generating..." : "Enable 2FA"}
            </button>
          )
        )}

        {/* Setup: show QR code */}
        {twoFaStep === "setup" && qrCode && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontWeight: 600 }}>1. Scan this QR code with Google Authenticator (or any TOTP app):</div>
            <img
              src={`data:image/png;base64,${qrCode}`}
              alt="Scan with authenticator app"
              style={{ width: 200, height: 200, borderRadius: 12, border: "2px solid var(--border)" }}
            />
            <div className="muted" style={{ fontSize: 12 }}>
              Can't scan? Enter this key manually: <code style={{ background: "var(--surface-2)", padding: "2px 6px", borderRadius: 4 }}>{backupSecret}</code>
            </div>
            <div style={{ fontWeight: 600 }}>2. Enter the 6-digit code from the app to confirm:</div>
            <form onSubmit={handleVerifySetup} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                className="input"
                type="text"
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                placeholder="000000"
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                autoFocus
                style={{ letterSpacing: "0.4em", fontSize: 22, textAlign: "center", maxWidth: 200 }}
              />
              {twoFaError && <div style={{ color: "var(--danger)", fontSize: 13, fontWeight: 600 }}>{twoFaError}</div>}
              <div style={{ display: "flex", gap: 8 }}>
                <button type="submit" className="btn btn-primary" disabled={twoFaBusy || totpCode.length !== 6}>
                  {twoFaBusy ? "Verifying..." : "Activate 2FA"}
                </button>
                <button type="button" className="btn btn-soft" onClick={() => { setTwoFaStep("idle"); setTotpCode(""); setTwoFaError(null); }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Disable 2FA */}
        {twoFaStep === "disable" && (
          <form onSubmit={handleDisable2fa} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontWeight: 600 }}>Enter your authenticator code to confirm disabling 2FA:</div>
            <input
              className="input"
              type="text"
              inputMode="numeric"
              pattern="\d{6}"
              maxLength={6}
              placeholder="000000"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
              autoFocus
              style={{ letterSpacing: "0.4em", fontSize: 22, textAlign: "center", maxWidth: 200 }}
            />
            {twoFaError && <div style={{ color: "var(--danger)", fontSize: 13, fontWeight: 600 }}>{twoFaError}</div>}
            <div style={{ display: "flex", gap: 8 }}>
              <button type="submit" className="btn btn-soft" style={{ color: "var(--danger)" }} disabled={twoFaBusy || totpCode.length !== 6}>
                {twoFaBusy ? "Disabling..." : "Confirm Disable"}
              </button>
              <button type="button" className="btn btn-soft" onClick={() => { setTwoFaStep("idle"); setTotpCode(""); setTwoFaError(null); }}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <button className="btn btn-soft" onClick={handleLogout} style={{ alignSelf: "flex-start", color: "var(--danger)" }}>
        <IconLogout size={16} /> Sign out
      </button>
    </div>
  );
}

function Row({ icon, title, subtitle, children }: { icon: React.ReactNode; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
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
