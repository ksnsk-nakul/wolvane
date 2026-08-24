import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { THEME_CONFIG } from "@/config/theme.ts";

export default function InteractiveBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 120, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 120, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Horizon Glass Dot Mesh */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          color: "hsl(var(--foreground))",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000 70%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000 70%, transparent 100%)",
        }}
      />

      {/* Interactive Mouse Glow */}
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full"
        style={{
          left: springX,
          top: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: `radial-gradient(circle, ${THEME_CONFIG.colors.primary}25 0%, transparent 70%)`,
        }}
      />

      {/* Ambient Horizon Glow Blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full blur-[120px]"
        style={{ backgroundColor: `${THEME_CONFIG.colors.primary}20` }}
      />
      <motion.div
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] top-[45%] h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: `${THEME_CONFIG.colors.accent}20` }}
      />
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, 35, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[35%] h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: `${THEME_CONFIG.colors.secondary}20` }}
      />
    </div>
  );
}