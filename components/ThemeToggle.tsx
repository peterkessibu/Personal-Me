"use client";

import { Moon, Sun } from "lucide-react";
import { applyTheme } from "@/components/theme-provider";

export default function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => {
        const next = document.documentElement.classList.contains("dark")
          ? "light"
          : "dark";
        applyTheme(next);
      }}
      className="iconbtn"
    >
      <Sun size={18} className="only-dark" />
      <Moon size={18} className="only-light" />
    </button>
  );
}
