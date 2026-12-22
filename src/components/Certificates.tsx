import { motion, type Variants } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

interface CertificateItem {
  skill: string;
  platform: string;
  src?: string;
  image: string;
}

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

function platformTitle({ item }: { item: CertificateItem }) {
  return item.src ? (
    <a
      href={item.src}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
    >
      {item.platform}
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  ) : (
    <span className="text-xs font-medium text-primary">
      {item.platform}
    </span>
  );
}

export default function Certificates({ certificateData }: { certificateData: CertificateItem[] }) {
  return (
    <section id="certificates" className="relative z-10 mx-auto max-w-4xl px-4 py-24 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Certificates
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
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 space-y-6"
      >
        {certificateData.map((item) => (
          <motion.div key={item.skill} variants={cardVariants} className="h-full">
            <Card className="horizon-glass flex h-full flex-col overflow-hidden justify-between border-white/10 transition-all hover:border-primary/50 hover:shadow-md">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-xl text-foreground">{item.skill}</CardTitle>
                    {platformTitle({ item })}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-white/10 bg-black/40">
                    <img
                      src={item.image}
                      alt={`${item.skill} - ${item.platform} Certificate`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0 m-0"
                    />
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}