import "server-only";

export const apiBaseUrl =
  process.env.API_BASE_URL ?? "http://127.0.0.1:3000/api/v1";
export function isDemoAdminEnabled() {
  return process.env.ENABLE_DEMO_ADMIN === "true";
}
