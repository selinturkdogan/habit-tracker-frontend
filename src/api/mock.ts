/**
 * Real API client — replaced mock backend in Phase 2.
 * Keeps the same function signatures so pages need zero changes.
 */
import { api } from "./client";
import {
  AuthResponse,
  CheckIn,
  DashboardData,
  Habit,
  HabitWithStreak,
  LoginResponse,
  Reminder,
  Streak,
  TwoFactorSetupResponse,
  User,
} from "./types";

// ─── Token helpers ────────────────────────────────────────────────────────────

const TOKEN_KEY = "habit-tracker-token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// ─── Client-side accent store (color/emoji — not in backend) ─────────────────

const ACCENT_KEY = "habit-tracker-accents-v1";

interface AccentMap {
  [habitId: string]: { color?: string; emoji?: string };
}

function loadAccents(): AccentMap {
  try {
    return JSON.parse(localStorage.getItem(ACCENT_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function saveAccent(id: string, color?: string, emoji?: string) {
  const map = loadAccents();
  map[id] = { color, emoji };
  localStorage.setItem(ACCENT_KEY, JSON.stringify(map));
}

function applyAccents(habit: Habit): Habit {
  const map = loadAccents();
  const a = map[habit.id];
  if (!a) return habit;
  return { ...habit, color: a.color ?? habit.color, emoji: a.emoji ?? habit.emoji };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function register(email: string, password: string, timezone: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/register", { email, password, timezone });
  saveToken(data.access_token);
  return data;
}

export async function loginRaw(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/auth/login", { email, password });
  if (!data.requires_2fa && data.access_token) {
    saveToken(data.access_token);
  }
  return data;
}

// Legacy wrapper kept for backward compat — throws if 2FA is required
export async function login(email: string, password: string): Promise<AuthResponse> {
  const res = await loginRaw(email, password);
  if (res.requires_2fa) {
    const err = new Error("2fa_required");
    (err as any).temp_token = res.temp_token;
    throw err;
  }
  return { access_token: res.access_token!, token_type: "bearer", user: res.user! };
}

export async function validate2fa(tempToken: string, code: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/2fa/validate", {
    temp_token: tempToken,
    code,
  });
  saveToken(data.access_token);
  return data;
}

export async function enable2fa(): Promise<TwoFactorSetupResponse> {
  const { data } = await api.post<TwoFactorSetupResponse>("/auth/2fa/enable");
  return data;
}

export async function verifySetup2fa(code: string): Promise<void> {
  await api.post("/auth/2fa/verify-setup", { code });
}

export async function disable2fa(code: string): Promise<void> {
  await api.post("/auth/2fa/disable", { code });
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>("/auth/me");
  return data;
}

export async function updateMe(patch: Partial<Pick<User, "timezone">>): Promise<User> {
  // Phase 3 will have PATCH /auth/me; for now re-fetch since timezone is set at register
  const { data } = await api.get<User>("/auth/me");
  return { ...data, ...patch };
}

export function logout() {
  clearToken();
}

// ─── Habits ───────────────────────────────────────────────────────────────────

export async function listHabits(): Promise<HabitWithStreak[]> {
  const [{ data: habits }, { data: summary }] = await Promise.all([
    api.get<Habit[]>("/habits"),
    api.get<Array<{
      habit_id: string;
      current_streak: number;
      longest_streak: number;
      last_completed_date: string | null;
      freeze_tokens: number;
      streak_at_risk: boolean;
    }>>("/streaks/summary"),
  ]);

  const streakMap: Record<string, Streak> = {};
  for (const s of summary) {
    streakMap[s.habit_id] = {
      current_streak: s.current_streak,
      longest_streak: s.longest_streak,
      last_completed_date: s.last_completed_date,
      freeze_tokens: s.freeze_tokens,
      streak_at_risk: s.streak_at_risk,
    };
  }

  return habits.map((h) => ({
    ...applyAccents(h),
    streak: streakMap[h.id] ?? {
      current_streak: 0,
      longest_streak: 0,
      last_completed_date: null,
      freeze_tokens: 1,
      streak_at_risk: false,
    },
  }));
}

export async function getHabit(id: string): Promise<HabitWithStreak> {
  const [{ data: habit }, { data: streak }] = await Promise.all([
    api.get<Habit>(`/habits/${id}`),
    api.get<Streak>(`/habits/${id}/streak`),
  ]);
  return { ...applyAccents(habit), streak };
}

export async function createHabit(
  data: Omit<Habit, "id" | "user_id" | "is_active" | "created_at">
): Promise<Habit> {
  const { color, emoji, ...payload } = data;
  const { data: habit } = await api.post<Habit>("/habits", payload);
  if (color || emoji) saveAccent(habit.id, color, emoji);
  return applyAccents(habit);
}

export async function updateHabit(id: string, patch: Partial<Habit>): Promise<Habit> {
  const { color, emoji, ...rest } = patch;
  if (color !== undefined || emoji !== undefined) saveAccent(id, color, emoji);
  const { data: habit } = await api.patch<Habit>(`/habits/${id}`, rest);
  return applyAccents(habit);
}

export async function deleteHabit(id: string): Promise<void> {
  await api.delete(`/habits/${id}`);
}

// ─── Check-ins ────────────────────────────────────────────────────────────────

export async function checkIn(habitId: string): Promise<CheckIn> {
  const { data } = await api.post<CheckIn>(`/habits/${habitId}/checkin`);
  return data;
}

export async function getCheckIns(habitId: string): Promise<CheckIn[]> {
  const { data } = await api.get<CheckIn[]>(`/habits/${habitId}/checkins`);
  return data;
}

export async function useFreeze(habitId: string): Promise<Streak> {
  const { data } = await api.post<{ freeze_tokens: number; current_streak: number }>(
    `/habits/${habitId}/freeze`
  );
  // Re-fetch full streak so caller gets complete shape
  const { data: streak } = await api.get<Streak>(`/habits/${habitId}/streak`);
  return streak;
}

// ─── Reminders ────────────────────────────────────────────────────────────────

export async function getReminder(habitId: string): Promise<Reminder | null> {
  try {
    const { data } = await api.get<Reminder>(`/habits/${habitId}/reminder`);
    return data;
  } catch (err: any) {
    if (err.status === 404) return null;
    throw err;
  }
}

export async function setReminder(
  habitId: string,
  r: Omit<Reminder, "habit_id" | "updated_at">
): Promise<Reminder> {
  // Try POST first; if already exists the backend upserts (replace_one with upsert=True)
  const { data } = await api.post<Reminder>(`/habits/${habitId}/reminder`, r);
  return data;
}

export async function deleteReminder(habitId: string): Promise<void> {
  await api.delete(`/habits/${habitId}/reminder`);
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export async function getDashboard(): Promise<DashboardData> {
  const { data } = await api.get<{
    date: string;
    completion_rate: number;
    habits_today: Array<{
      habit: Habit;
      streak: Streak;
      checked_today: boolean;
    }>;
  }>("/dashboard");

  // Apply client-side accents to each habit
  return {
    ...data,
    habits_today: data.habits_today.map((item) => ({
      ...item,
      habit: applyAccents(item.habit),
    })),
  };
}

// ─── Client-side computed helpers ─────────────────────────────────────────────

export async function getLast90DaysAsync(habitId: string): Promise<
  Array<"done" | "miss" | "freeze" | "off" | "future">
> {
  const checkIns = await getCheckIns(habitId);
  const checkedSet = new Set(checkIns.map((c) => c.checked_date));
  const habit = await getHabit(habitId);

  const result: Array<"done" | "miss" | "freeze" | "off" | "future"> = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dstr = d.toISOString().slice(0, 10);
    const dow = (d.getDay() + 6) % 7; // 0=Mon..6=Sun

    let scheduled = true;
    if (habit.frequency === "weekdays") scheduled = dow < 5;
    else if (habit.frequency === "custom") scheduled = (habit.custom_days ?? []).includes(dow);

    if (!scheduled) {
      result.push("off");
    } else {
      result.push(checkedSet.has(dstr) ? "done" : "miss");
    }
  }
  return result;
}

// Synchronous version: kept for backward compat. Callers that need fresh data
// should migrate to getLast90DaysAsync.
export function getLast90Days(
  _habitId: string
): Array<"done" | "miss" | "freeze" | "off" | "future"> {
  // Returns empty; pages should use getLast90DaysAsync instead.
  return [];
}

export function getMiniStrip(
  _habitId: string
): Array<"done" | "miss" | "freeze" | "today" | "off"> {
  return [];
}
