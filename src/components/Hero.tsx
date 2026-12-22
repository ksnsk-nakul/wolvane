import { motion, type Variants } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

interface HeroProps {
  social: { platform: string; src: string; icon: IconDefinition; target?: string }[];
}

function socialLink(link : { platform: string; src: string; icon: IconDefinition; target?: string }) {
  if (link.target) {
    return (
      <a
        href={link.src}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-foreground transition-colors"
        aria-label={link.platform}
        key={link.platform}
      >
        <FontAwesomeIcon icon={link.icon} className="h-5 w-5" />
      </a>
    );
  } else {
    return (
      <a href={link.src} className="hover:text-foreground transition-colors" key={link.platform} aria-label={link.platform}>
        <FontAwesomeIcon icon={link.icon} className="h-5 w-5" />
      </a>
    );
  }
};

export default function Hero({ social }: HeroProps) {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.15] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute left-1/2 top-[-10%] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-primary/40 blur-[120px]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center md:px-6"
      >

        <motion.h1 variants={item} className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Nakul Sri Kuber K S
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-xl font-medium text-primary">
          Backend Laravel Developer Transitioning to Data Analyst
        </motion.p>

        <motion.p variants={item} className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          Full-Stack Laravel Developer transitioning to Data Analyst with 2+ years of production experience building PHP/Laravel web applications and querying, cleaning, and validating relational MySQL. Skilled in PHP 8.x, Laravel, Vue.js, SQL, and Python (Pandas, NumPy, Seaborn) to bridge reliable web engineering with structured operational reporting and data analysis.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "#projects")}
            className={buttonVariants({ size: "lg", className: "group gap-2" })}
          >
            View projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/Resume.pdf"
            download
            className={buttonVariants({ size: "lg", variant: "outline", className: "gap-2" })}
          >
            <Download className="h-4 w-4" />
            Download resume
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-8 flex items-center gap-5 text-muted-foreground">
          {social.map((link) => (
            socialLink(link)
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}