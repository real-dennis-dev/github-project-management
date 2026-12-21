// ThemeToggle.jsx
import React from "react";
import { Moon, Sun } from "lucide-react";

const THEME_KEY = "pm-theme";

const getInitialDark = () => {
  if (typeof window === "undefined") return true;
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored !== null) return stored === "dark";
  // Dark is the default experience
  return true;
};

export const ThemeToggle = ({ className = "", size = "md" }) => {
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window !== "undefined") {
      const initial = getInitialDark();
      document.documentElement.classList.toggle("dark", initial);
      return initial;
    }
    return true;
  });

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const sizes = {
    sm: "h-5 w-10",
    md: "h-6 w-11",
    lg: "h-7 w-12",
  };

  const toggleSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`
        relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        ${isDark ? "bg-primary-500" : "bg-neutral-300"}
        ${sizes[size]}
        ${className}
      `}
      role="switch"
      aria-checked={isDark}
    >
      <span
        className={`
          pointer-events-none inline-flex items-center justify-center rounded-full bg-neutral-100 shadow-lg ring-0 transition duration-200 ease-in-out text-neutral-900
          ${
            isDark
              ? `translate-x-5 ${toggleSizes[size]}`
              : `translate-x-0 ${toggleSizes[size]}`
          }
        `}
      >
        {isDark ? (
          <Moon size={12} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Sun size={12} strokeWidth={2} aria-hidden="true" />
        )}
      </span>
    </button>
  );
};
