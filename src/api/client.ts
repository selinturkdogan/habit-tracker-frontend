import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT on every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("habit-tracker-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Propagate HTTP errors with a status property so callers can inspect it
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status: number | undefined = err.response?.status;
    const message: string =
      err.response?.data?.detail ??
      (typeof err.response?.data === "string" ? err.response.data : err.message);
    const enriched = new Error(message);
    (enriched as any).status = status;
    return Promise.reject(enriched);
  }
);
