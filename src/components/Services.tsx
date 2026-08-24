import { motion } from "motion/react";
import { Server, Cloud, CreditCard, Cpu } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Fullstack Web Development",
    description: "Designing and building production-grade web platforms with Laravel, Inertia.js, React, and Vue.",
  },
  {
    icon: CreditCard,
    title: "Payment Gateway Integrations",
    description: "Integrating secure transaction workflows and real-time payment solutions across regional and global providers.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description: "Deploying secure, highly available architectures on AWS, Google Cloud Storage, and Linux environments.",
  },
  {
    icon: Cpu,
    title: "API Architecture & Real-Time Booking",
    description: "Constructing scalable RESTful APIs, headless backend structures, and real-time scheduling engines.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            What I bring to full-stack engineering and cloud deployments.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-border p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-medium">{service.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}