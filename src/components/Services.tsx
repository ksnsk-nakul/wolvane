import { motion } from "motion/react";
import { Code2, CreditCard, Cloud, Cpu } from "lucide-react";

const SERVICES = [
  {
    icon: Code2,
    title: "Fullstack Web Development",
    description:
      "Designing and building production-grade web platforms with Laravel, Inertia.js, React, and Vue.",
  },
  {
    icon: CreditCard,
    title: "Payment Gateway Integrations",
    description:
      "Integrating secure transaction workflows and real-time payment solutions across regional and global providers.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Deploying secure, highly available architectures on AWS, Google Cloud Storage, and Linux environments.",
  },
  {
    icon: Cpu,
    title: "API Architecture & Real-Time Booking",
    description:
      "Constructing scalable RESTful APIs, headless backend structures, and real-time scheduling engines.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 w-full">
      <div className="text-center max-w-2xl mx-auto mb-16 px-4">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Services
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          What I bring to full-stack engineering and cloud deployments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              // Prevent layout resets on dynamic height updates
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              // CRITICAL FIX: viewport.once ensures animation runs only once and stays visible
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="horizon-glass group relative flex flex-col items-start p-8 rounded-2xl border border-white/10 hover:border-primary/40 transition-colors text-left"
            >
              {/* Icon Container with dynamic theme hue accent border */}
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary mb-6 transition-transform group-hover:scale-105">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="text-xl font-medium text-foreground mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}