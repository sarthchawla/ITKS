"use client";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../context/theme-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 dark:bg-zinc-900/80 backdrop-blur-lg border border-gray-300/20 dark:border-zinc-700/50 hover:bg-white/20 dark:hover:bg-zinc-800/80 transition-all duration-300 shadow-lg hover:shadow-xl"
      aria-label="Toggle theme"
      aria-pressed={theme === "dark"}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180 }}
        transition={{ duration: 0.3 }}
        className="relative w-5 h-5"
      >
        {theme === "dark" ? (
          <Moon className="w-5 h-5 text-white" />
        ) : (
          <Sun className="w-5 h-5 text-gray-900" />
        )}
      </motion.div>
    </button>
  );
}

