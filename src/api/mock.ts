// In-memory mock backend. Will be swapped for axios calls in Phase 2.
import {
  AuthResponse,
  CheckIn,
  DashboardData,
  Habit,
  HabitWithStreak,
  Reminder,
  Streak,
  User,
} from "./types";

const LS_KEY = "habit-tracker-state-v1";

interface State {
  user: User | null;
  token: string | null;
  habits: Habit[];
  checkIns: CheckIn[];
  streaks: Record<string, Streak>; // habit_id -> Streak
  reminders: Record<string, Reminder>; // habit_id -> Reminder
}

const uuid = () => crypto.randomUUID();
const today = () => new Date().toISOString().slice(0, 10);
const todayDow = () => {
  const js = new Date().getDay(); // 0=Sun..6=Sat
  return (js + 6) % 7; // 0=Mon..6=Sun
};

const sample = (): State => {
  const userId = uuid();
  const habits: Habit[] = [
    {
      id: uuid(),
      user_id: userId,
      title: "Morning stretch",
      description: "10 minute mobility flow before coffee.",
      frequency: "daily",
      is_active: true,
      created_at: new Date().toISOString(),
      color: "#FF7A59",
      emoji: "🧘",
    },
    {
      id: uuid(),
      user_id: userId,
      title: "Read 20 pages",
      description: "Fiction or non-fiction, doesn't matter.",
      frequency: "daily",
      is_active: true,
      created_at: new Date().toISOString(),
      color: "#B388FF",
      emoji: "📚",
    },
    {
      id: uuid(),
      user_id: userId,
      title: "Gym session",
      description: "",
      frequency: "custom",
      custom_days: [0, 2, 4],
      is_active: true,
      created_at: new Date().toISOString(),
      color: "#34D399",
      emoji: "💪",
    },
    {
      id: uuid(),
      user_id: userId,
      title: "Journal",
      description: "Three sentences. Just three.",
      frequency: "daily",
      is_active: true,
      created_at: new Date().toISOString(),
      color: "#FBBF24",
      emoji: "📓",
    },
  ];

  const streaks: Record<string, Streak> = {};
  const seeds = [12, 47, 3, 1];
  habits.forEach((h, i) => {
    streaks[h.id] = {
      current_streak: seeds[i],
      longest_streak: Math.max(seeds[i], i === 0 ? 24 : seeds[i]),
      last_completed_date: i === 2 ? null : today(),
      freeze_tokens: 1,
      streak_at_risk: i === 3,
    };
  });

  const checkIns: CheckIn[] = [];
  habits.forEach((h, i) => {
    if (i === 0 || i === 1) {
      checkIns.push({
        id: uuid(),
        habit_id: h.id,
        checked_date: today(),
        checked_at: new Date().toISOString(),
      });
    }
    // backfill some history
    for (let d = 1; d < 30; d++) {
      if (Math.random() > 0.2) {
        const date = new Date();
        date.setDate(date.getDate() - d);
        checkIns.push({
          id: uuid(),
          habit_id: h.id,
          checked_date: date.toISOString().slice(0, 10),
          checked_at: date.toISOString(),
        });
      }
    }
  });

  const reminders: Record<string, Reminder> = {
    [habits[0].id]: {
      habit_id: habits[0].id,
      times: ["07:00", "20:30"],
      message: "Don't forget to stretch!",
      enabled: true,
      updated_at: new Date().toISOString(),
    },
  };

  return {
    user: {
      id: userId,
      email: "you@example.com",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
      created_at: new Date().toISOString(),
    },
    token: "mock-token-" + uuid(),
    habits,
    checkIns,
    streaks,
    reminders,
  };
};

function load(): State {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw) as State;
  } catch {}
  return { user: null, token: null, habits: [], checkIns: [], streaks: {}, reminders: {} };
}

function save(state: State) {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

let state: State = load();

function delay<T>(value: T, ms = 220): Promise<T> {
  return new Promise((res) => setTimeout(() => res(value), ms));
}

function recomputeAtRisk(habit: Habit, streak: Streak): boolean {
  // streak_at_risk: scheduled today + not checked yet + local time past 9pm
  const isScheduled =
    habit.frequency === "daily" ||
    (habit.frequency === "weekdays" && todayDow() < 5) ||
    (habit.frequency === "custom" && (habit.custom_days ?? []).includes(todayDow()));
  if (!isScheduled) return false;
  if (streak.last_completed_date === today()) return false;
  const hour = new Date().getHours();
  return hour >= 21;
}

// ───────── Auth ─────────
export async function register(email: string, password: string, timezone: string): Promise<AuthResponse> {
  void password;
  const user: User = {
    id: uuid(),
    email,
    timezone,
    created_at: new Date().toISOString(),
  };
  state = {
    ...sample(),
    user,
    token: "mock-token-" + uuid(),
  };
  // override user id in habits
  state.habits = state.habits.map((h) => ({ ...h, user_id: user.id }));
  save(state);
  return delay({ access_token: state.token!, token_type: "bearer", user });
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  void password;
  if (!state.user || state.user.email !== email) {
    // create fresh sample session for this email
    const seed = sample();
    state = { ...seed, user: { ...seed.user!, email } };
  }
  state.token = "mock-token-" + uuid();
  save(state);
  return delay({ access_token: state.token, token_type: "bearer", user: state.user! });
}

export async function getMe(): Promise<User> {
  if (!state.user) throw new Error("Not authenticated");
  return delay(state.user);
}

export async function updateMe(patch: Partial<Pick<User, "timezone">>): Promise<User> {
  if (!state.user) throw new Error("Not authenticated");
  state.user = { ...state.user, ...patch };
  save(state);
  return delay(state.user);
}

export function logout() {
  state.token = null;
  save(state);
}

export function getToken(): string | null {
  return state.token;
}

// ───────── Habits ─────────
export async function listHabits(): Promise<HabitWithStreak[]> {
  const result = state.habits
    .filter((h) => h.is_active)
    .map((h) => {
      const streak = state.streaks[h.id] ?? {
        current_streak: 0,
        longest_streak: 0,
        last_completed_date: null,
        freeze_tokens: 1,
        streak_at_risk: false,
      };
      return { ...h, streak: { ...streak, streak_at_risk: recomputeAtRisk(h, streak) } };
    });
  return delay(result);
}

export async function getHabit(id: string): Promise<HabitWithStreak> {
  const h = state.habits.find((x) => x.id === id);
  if (!h) throw new Error("Habit not found");
  const streak = state.streaks[id] ?? {
    current_streak: 0,
    longest_streak: 0,
    last_completed_date: null,
    freeze_tokens: 1,
    streak_at_risk: false,
  };
  return delay({ ...h, streak: { ...streak, streak_at_risk: recomputeAtRisk(h, streak) } });
}

export async function createHabit(data: Omit<Habit, "id" | "user_id" | "is_active" | "created_at">): Promise<Habit> {
  if (!state.user) throw new Error("Not authenticated");
  const habit: Habit = {
    ...data,
    id: uuid(),
    user_id: state.user.id,
    is_active: true,
    created_at: new Date().toISOString(),
  };
  state.habits.push(habit);
  state.streaks[habit.id] = {
    current_streak: 0,
    longest_streak: 0,
    last_completed_date: null,
    freeze_tokens: 1,
    streak_at_risk: false,
  };
  save(state);
  return delay(habit);
}

export async function updateHabit(id: string, patch: Partial<Habit>): Promise<Habit> {
  const idx = state.habits.findIndex((h) => h.id === id);
  if (idx === -1) throw new Error("Habit not found");
  state.habits[idx] = { ...state.habits[idx], ...patch };
  save(state);
  return delay(state.habits[idx]);
}

export async function deleteHabit(id: string): Promise<void> {
  const idx = state.habits.findIndex((h) => h.id === id);
  if (idx === -1) throw new Error("Habit not found");
  state.habits[idx].is_active = false;
  save(state);
  return delay(undefined);
}

// ───────── Check-ins ─────────
export async function checkIn(habitId: string): Promise<CheckIn> {
  const t = today();
  const existing = state.checkIns.find((c) => c.habit_id === habitId && c.checked_date === t);
  if (existing) {
    const err = new Error("Already checked in today");
    (err as any).status = 409;
    throw err;
  }
  const ci: CheckIn = {
    id: uuid(),
    habit_id: habitId,
    checked_date: t,
    checked_at: new Date().toISOString(),
  };
  state.checkIns.push(ci);

  const streak = state.streaks[habitId] ?? {
    current_streak: 0,
    longest_streak: 0,
    last_completed_date: null,
    freeze_tokens: 1,
    streak_at_risk: false,
  };
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const ystr = yesterday.toISOString().slice(0, 10);
  const incremented =
    streak.last_completed_date === ystr || streak.last_completed_date === null
      ? streak.current_streak + 1
      : 1;
  state.streaks[habitId] = {
    current_streak: incremented,
    longest_streak: Math.max(incremented, streak.longest_streak),
    last_completed_date: t,
    freeze_tokens: streak.freeze_tokens,
    streak_at_risk: false,
  };
  save(state);
  return delay(ci);
}

export async function getCheckIns(habitId: string): Promise<CheckIn[]> {
  return delay(state.checkIns.filter((c) => c.habit_id === habitId));
}

export async function useFreeze(habitId: string): Promise<Streak> {
  const streak = state.streaks[habitId];
  if (!streak || streak.freeze_tokens <= 0) throw new Error("No freeze tokens");
  state.streaks[habitId] = {
    ...streak,
    freeze_tokens: streak.freeze_tokens - 1,
    streak_at_risk: false,
    last_completed_date: today(),
  };
  save(state);
  return delay(state.streaks[habitId]);
}

// ───────── Reminders ─────────
export async function getReminder(habitId: string): Promise<Reminder | null> {
  return delay(state.reminders[habitId] ?? null);
}

export async function setReminder(habitId: string, r: Omit<Reminder, "habit_id" | "updated_at">): Promise<Reminder> {
  const rem: Reminder = { ...r, habit_id: habitId, updated_at: new Date().toISOString() };
  state.reminders[habitId] = rem;
  save(state);
  return delay(rem);
}

export async function deleteReminder(habitId: string): Promise<void> {
  delete state.reminders[habitId];
  save(state);
  return delay(undefined);
}

// ───────── Dashboard ─────────
export async function getDashboard(): Promise<DashboardData> {
  const t = today();
  const active = state.habits.filter((h) => h.is_active);
  const scheduledToday = active.filter((h) => {
    if (h.frequency === "daily") return true;
    if (h.frequency === "weekdays") return todayDow() < 5;
    return (h.custom_days ?? []).includes(todayDow());
  });
  const habitsWithStatus = scheduledToday.map((h) => {
    const streak = state.streaks[h.id] ?? {
      current_streak: 0,
      longest_streak: 0,
      last_completed_date: null,
      freeze_tokens: 1,
      streak_at_risk: false,
    };
    const checked_today = state.checkIns.some((c) => c.habit_id === h.id && c.checked_date === t);
    return {
      habit: h,
      streak: { ...streak, streak_at_risk: recomputeAtRisk(h, streak) },
      checked_today,
    };
  });
  const done = habitsWithStatus.filter((x) => x.checked_today).length;
  const rate = habitsWithStatus.length === 0 ? 0 : done / habitsWithStatus.length;
  return delay({ date: t, completion_rate: rate, habits_today: habitsWithStatus });
}

// ───────── Helpers ─────────
export function getLast90Days(habitId: string) {
  // Returns array of CellStatus length 90, oldest first
  const result: Array<"done" | "miss" | "freeze" | "off" | "future"> = [];
  const h = state.habits.find((x) => x.id === habitId);
  for (let i = 89; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dstr = d.toISOString().slice(0, 10);
    const dow = (d.getDay() + 6) % 7;
    let scheduled = true;
    if (h) {
      if (h.frequency === "weekdays") scheduled = dow < 5;
      else if (h.frequency === "custom") scheduled = (h.custom_days ?? []).includes(dow);
    }
    if (!scheduled) {
      result.push("off");
      continue;
    }
    const checked = state.checkIns.some((c) => c.habit_id === habitId && c.checked_date === dstr);
    result.push(checked ? "done" : "miss");
  }
  return result;
}

export function getMiniStrip(habitId: string): Array<"done" | "miss" | "freeze" | "today" | "off"> {
  const result: Array<"done" | "miss" | "freeze" | "today" | "off"> = [];
  const h = state.habits.find((x) => x.id === habitId);
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dstr = d.toISOString().slice(0, 10);
    const dow = (d.getDay() + 6) % 7;
    let scheduled = true;
    if (h) {
      if (h.frequency === "weekdays") scheduled = dow < 5;
      else if (h.frequency === "custom") scheduled = (h.custom_days ?? []).includes(dow);
    }
    if (!scheduled) {
      result.push("off");
      continue;
    }
    const checked = state.checkIns.some((c) => c.habit_id === habitId && c.checked_date === dstr);
    if (i === 0 && !checked) {
      result.push("today");
    } else {
      result.push(checked ? "done" : "miss");
    }
  }
  return result;
}
