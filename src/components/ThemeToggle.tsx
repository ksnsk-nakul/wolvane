import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-background/40 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20 dark:border-white/10"
      aria-label="Toggle Horizon Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180, scale: 1 }}
        transition={{ duration: 0.4, ease: "backOut" }}
        className="relative flex items-center justify-center text-foreground"
      >
        {theme === "dark" ? (
          <Moon className="h-5 w-5 text-violet-400" />
        ) : (
          <Sun className="h-5 w-5 text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
}