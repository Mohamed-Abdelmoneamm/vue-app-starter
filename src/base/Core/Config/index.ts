export const env = {
  appName: import.meta.env.VITE_APP_NAME?.trim() || "Vue Starter",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim() || "/api",
  defaultDark: import.meta.env.VITE_DEFAULT_THEME !== "light",
};

export const author = "Mohamed Abdelmoneam";
