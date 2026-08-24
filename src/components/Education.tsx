import { motion, type Variants } from "motion/react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

const educationData: EducationItem[] = [
  {
    degree: "B.E. in Electronics and Communication Engineering",
    institution: "Sri Ramakrishna Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    period: "2019 – 2023",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Education() {
  return (
    <section id="education" className="relative z-10 mx-auto max-w-4xl px-4 py-24 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Education
        </h2>
        <p className="mt-4 text-muted-foreground">
          Academic foundation in engineering and problem solving.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 space-y-6"
      >
        {educationData.map((item) => (
          <motion.div
            key={item.degree}
            variants={itemVariants}
            className="horizon-glass group relative flex flex-col gap-6 rounded-xl border border-white/10 p-6 transition-all hover:border-primary/50 hover:shadow-md md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-start gap-4 text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary transition-transform group-hover:scale-105">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-lg font-medium leading-snug text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1 font-normal text-muted-foreground">
                  {item.institution}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {item.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center md:self-start">
              <Badge
                variant="secondary"
                className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs font-normal text-muted-foreground bg-primary/10"
              >
                <Calendar className="h-3 w-3 text-primary" />
                {item.period}
              </Badge>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}