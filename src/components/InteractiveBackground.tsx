import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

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
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      <motion.div
        className="absolute h-[600px] w-[600px] rounded-full"
        style={{
          left: springX,
          top: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)",
        }}
      />

      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full bg-violet-500/20 blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] top-[45%] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, 35, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[35%] bottom-[10%] h-80 w-80 rounded-full bg-cyan-400/20 blur-[110px]"
      />
    </div>
  );
}