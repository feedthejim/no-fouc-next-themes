"use client";

import { useState } from "react";

function getInitialTheme(): "light" | "dark" {
  // SSR fallback
  if (typeof document === "undefined") {
    return "light";
  }

  // Read the DOM state that the sync script already set
  // This mirrors the sync script logic but reads from DOM instead of recalculating
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(newTheme: "light" | "dark") {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(newTheme);
  root.setAttribute("data-theme", newTheme);

  // Set cookie with 1 year expiry
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `theme=${newTheme}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => getInitialTheme());

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    applyTheme(newTheme);
    setTheme(newTheme);
  };

  const isLight = theme === "light";
  const Icon = isLight ? MoonIcon : SunIcon;
  const label = `Switch to ${isLight ? "dark" : "light"} mode`;

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4"
      style={{
        background: "var(--button-primary-bg)",
        color: "var(--button-primary-text)",
        boxShadow: `0 20px 25px -5px var(--shadow-color)`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--button-primary-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--button-primary-bg)";
      }}
      aria-label={label}
      suppressHydrationWarning
    >
      <Icon />
      <span suppressHydrationWarning>{label}</span>
    </button>
  );
}

function MoonIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
      <path
        d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
        suppressHydrationWarning
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
        clipRule="evenodd"
        suppressHydrationWarning
      />
    </svg>
  );
}
