import { motion, type Variants } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Project {
  name: string;
  category: string;
  tags: string[];
  points: string[];
}

const projects: Project[] = [
  {
    name: "Dreweel",
    category: "Delivery Platform",
    tags: ["Vehicle Filtering", "Laravel", "Optimization"],
    points: [
      "Maintained and extended Delivery Service modules supporting category-based vehicle filtering.",
      "Improved service assignment accuracy and system responsiveness through optimized filtering logic.",
    ],
  },
  {
    name: "Babel Ride",
    category: "Ride Hailing",
    tags: ["Allocation Engine", "Safety Systems", "Core Logic"],
    points: [
      "Developed and enforced gender-restricted ride allocation logic while preserving existing driver assignment rules.",
      "Ensured feature reliability without impacting core booking stability.",
    ],
  },
  {
    name: "GoParcel",
    category: "Logistics & Payments",
    tags: ["DragonPay", "Checkout", "Payment Gateway"],
    points: [
      "Integrated Dragon Pay web checkout page for Taxi, Delivery, and Subscription charges.",
      "Handled the checkout flow per requirements and managed payment flow in a secure and optimized way.",
    ],
  },
  {
    name: "Restart",
    category: "Transport & Routing",
    tags: ["Google Routes API", "Fixed Fares", "Maps Migration"],
    points: [
      "Developed and deployed a Zone Fixed Fare feature on top of existing pricing for connecting two zones.",
      "Migrated routing from Google Maps' legacy Places and Directions APIs to Places New and Routes APIs.",
    ],
  },
  {
    name: "Inga",
    category: "Authentication Services",
    tags: ["SMS Gateway", "OTP Auth", "Coding Mantra"],
    points: [
      "Integrated an SMS gateway (Coding Mantra) and used it for OTP authentication.",
      "Ensured feature reliability without impacting core booking stability.",
    ],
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 md:px-6 relative z-10">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
          Projects
        </h2>
        <p className="mt-4 text-muted-foreground">
          Production features shipped across booking, delivery, and payment platforms.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((p) => (
          <motion.div key={p.name} variants={cardVariants} className="h-full">
            <Card className="horizon-glass flex h-full flex-col justify-between border-white/10 transition-all hover:border-primary/50 hover:shadow-md">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-xl text-foreground">{p.name}</CardTitle>
                    <span className="text-xs font-medium text-primary">
                      {p.category}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md px-2 py-0.5 text-[11px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}