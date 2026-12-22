import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function InteractiveBackground() {
  const [hue, setHue] = useState<string>("--theme-hue");
  const [isDark, setIsDark] = useState<boolean>(true);

  const springX = useSpring(0, { damping: 30, stiffness: 120 });
  const springY = useSpring(0, { damping: 30, stiffness: 120 });

  useEffect(() => {
    // Helper to read the current --theme-hue CSS variable
    const updateThemeValues = () => {
      const computedHue = getComputedStyle(document.documentElement)
        .getPropertyValue("--theme-hue")
        .trim();
      if (computedHue) setHue(computedHue);

      setIsDark(document.documentElement.classList.contains("dark"));
    };

    updateThemeValues();

    // Listen for class changes on <html> to update dark/light grid dots
    const observer = new MutationObserver(updateThemeValues);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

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

  // Derived Grid Dot Color based on Hue and Dark/Light Mode
  const dotColor = isDark
    ? `oklch(0.85 0.05 ${hue} / 25%)`
    : `oklch(0.25 0.05 ${hue} / 20%)`;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Dynamic Hue Dot Grid */}
      <svg className="absolute inset-0 h-full w-full opacity-80">
        <defs>
          <pattern
            id="dot-grid-pattern"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill={dotColor} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid-pattern)" />
      </svg>

      {/* Interactive Mouse Spotlight (Tinted to Theme Hue) */}
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full"
        style={{
          left: springX,
          top: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: `radial-gradient(circle, oklch(0.68 0.24 ${hue} / 22%) 0%, transparent 70%)`,
        }}
      />

      {/* Primary Ambient Blob */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full blur-[120px]"
        style={{
          backgroundColor: `oklch(0.65 0.22 ${hue} / 18%)`,
        }}
      />

      {/* Secondary Complementary Blob */}
      <motion.div
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] top-[45%] h-80 w-80 rounded-full blur-[120px]"
        style={{
          backgroundColor: `oklch(0.65 0.22 calc(${hue} + 40) / 15%)`,
        }}
      />
    </div>
  );
}