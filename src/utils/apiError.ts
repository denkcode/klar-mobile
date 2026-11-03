import axios from "axios";

export function apiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (data && typeof data === "object" && "message" in data && typeof data.message === "string") return data.message;
    if (error.code === "ECONNABORTED" || !error.response) return "Couldn't reach the server. Check your connection.";
  }
  return fallback;
}
