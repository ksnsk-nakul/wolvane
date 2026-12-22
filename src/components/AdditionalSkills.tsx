import { motion, type Variants } from "motion/react";
import { Badge } from "@/components/ui/badge";

interface SkillGroup {
  label: string;
  icon: React.ElementType;
  items: string[];
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function AdditionalSkills({ additionalSkills }: { additionalSkills: SkillGroup[] }) {
  return (
    <section id="additional-skills" className="relative z-10 mx-auto max-w-5xl px-4 py-24 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Additional Skills
        </h2>
        <p className="mt-4 text-muted-foreground">
          Core stack and tools I use to design, build, and deploy web applications.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 space-y-4"
      >
        {additionalSkills.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.label}
              variants={itemVariants}
              className="horizon-glass flex flex-col gap-4 rounded-xl border border-white/10 p-5 transition-colors hover:border-primary/40 sm:flex-row sm:items-center"
            >
              <div className="flex w-56 shrink-0 items-center gap-2.5 text-sm font-medium text-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <span>{group.label}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <Badge
                    key={s}
                    variant="secondary"
                    className="rounded-lg border border-white/5 px-3 py-1.5 text-xs font-normal text-muted-foreground transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:bg-primary/10 hover:text-foreground hover:cursor-pointer"
                  >
                    {s}
                  </Badge>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}