import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function InteractiveBackground() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const springX = useSpring(0, { damping: 30, stiffness: 120 });
  const springY = useSpring(0, { damping: 30, stiffness: 120 });

  useEffect(() => {
    // Check initial theme state
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    // Observe theme class changes on <html>
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const handleMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      observer.disconnect();
    };
  }, [springX, springY]);

  const dotColor = theme === "dark" ? "rgba(255, 255, 255, 0.25)" : "rgba(0, 0, 0, 0.25)";

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* SVG Dot Grid */}
      <svg className="absolute inset-0 h-full w-full opacity-60">
        <defs>
          <pattern id="dot-grid-pattern" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill={dotColor} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid-pattern)" />
      </svg>

      {/* Interactive Mouse Spotlight */}
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full"
        style={{
          left: springX,
          top: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)",
        }}
      />

      {/* Horizon Ambient Blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] top-[45%] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[120px]"
      />
    </div>
  );
}