
"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { getTheme, setTheme, type Theme } from "@/lib/theme";

export default function ThemeToggle() {
  const [theme, setCurrentTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = getTheme();
    setCurrentTheme(savedTheme);
    setTheme(savedTheme);
  }, []);

  function toggleTheme() {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    setCurrentTheme(newTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="border-line bg-surface text-ink flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
      {theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}
