import React, { useState, useEffect } from "react";
import { motion, type Variants } from "motion/react";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const SHEETDB_ENDPOINT = "https://sheetdb.io/api/v1/vtk52e9fsrzp6";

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

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Automatically reset the success screen back to the form after 5 seconds
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formattedDate = new Date().toLocaleString();
      const response = await fetch(SHEETDB_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          data: [
            {
              Name: formData.name,
              Email: formData.email,
              Message: formData.message,
              Date: formattedDate,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message. Please try again later.");
      }

      // Automatically clear form input values and set success state
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-4 text-muted-foreground">
          Have a project in mind, a role to discuss, or just want to connect? Send a message or reach out directly.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-8 md:grid-cols-5"
      >
        {/* Contact Info Card */}
        <motion.div variants={itemVariants} className="md:col-span-2">
          <Card className="h-full border-border/80 bg-card/40 backdrop-blur-sm">
            <CardContent className="flex h-full flex-col justify-between p-6">
              <div className="space-y-6">
                <h3 className="text-xl font-medium">Contact Details</h3>

                <div className="space-y-4">
                  <a
                    href="mailto:ksnsk2001@gmail.com"
                    className="group flex items-center gap-3.5 rounded-lg border border-transparent p-2 transition-colors hover:border-border hover:bg-muted/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium text-foreground group-hover:text-primary">
                        ksnsk2001@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 p-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-medium text-foreground">
                        Coimbatore, Tamil Nadu, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-xs font-medium text-muted-foreground">
                  Connect on social platforms
                </p>
                <div className="mt-3 flex gap-3">
                  <a
                    href="https://github.com/ksnsk-nakul"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-foreground"
                    aria-label="GitHub"
                  >
                    <FontAwesomeIcon icon={faGithub} className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/nakul-sri-kuber-384233193"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-foreground"
                    aria-label="LinkedIn"
                  >
                    <FontAwesomeIcon icon={faLinkedin} className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div variants={itemVariants} className="md:col-span-3">
          <Card className="border-border/80 bg-card/40 backdrop-blur-sm">
            <CardContent className="p-6">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="h-12 w-12 text-primary animate-bounce" />
                  <h3 className="mt-4 text-xl font-medium">Message Received!</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your details were saved directly to my sheet. I'll reach out soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="rounded-lg bg-destructive/10 p-3 text-xs text-destructive">
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-muted-foreground">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="mt-1.5 w-full rounded-lg border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-muted-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="mt-1.5 w-full rounded-lg border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="How can I help you?"
                      className="mt-1.5 w-full rounded-lg border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={buttonVariants({ size: "lg", className: "w-full gap-2 mt-2 cursor-pointer" })}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving to Sheet...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}