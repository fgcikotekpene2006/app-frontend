
export type Theme = "light" | "dark";

const THEME_KEY = "fgc-theme";

export function getTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }

  return (localStorage.getItem(THEME_KEY) as Theme) || "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}
