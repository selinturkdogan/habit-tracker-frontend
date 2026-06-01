// API contract types — match the Phase 1 backend spec exactly.

export type Frequency = "daily" | "weekdays" | "custom";

export interface User {
  id: string;
  email: string;
  timezone: string;
  created_at: string;
  otp_enabled?: boolean;
}

export interface Habit {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  frequency: Frequency;
  custom_days?: number[]; // 0=Mon..6=Sun
  is_active: boolean;
  created_at: string;

  // client-only fields (NOT in backend contract — for UI accents)
  color?: string;
  emoji?: string;
}

export interface Streak {
  current_streak: number;
  longest_streak: number;
  last_completed_date: string | null;
  freeze_tokens: number;
  streak_at_risk: boolean;
}

export interface HabitWithStreak extends Habit {
  streak: Streak;
}

export interface CheckIn {
  id: string;
  habit_id: string;
  checked_date: string; // YYYY-MM-DD
  checked_at: string; // ISO
}

export interface Reminder {
  habit_id: string;
  times: string[]; // "HH:MM"
  message: string;
  enabled: boolean;
  updated_at: string;
}

export interface DashboardData {
  date: string;
  completion_rate: number;
  habits_today: Array<{
    habit: Habit;
    streak: Streak;
    checked_today: boolean;
  }>;
}

export interface AuthResponse {
  access_token: string;
  token_type: "bearer";
  user: User;
}

export interface LoginResponse {
  requires_2fa: boolean;
  temp_token?: string;
  access_token?: string;
  token_type: "bearer";
  user?: User;
}

export interface TwoFactorSetupResponse {
  qr_code: string;   // base64 PNG
  secret: string;
  message: string;
}
