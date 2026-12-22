import React from "react";
import { ArrowUp } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface FooterProps {
  social: {
    platform: string;
    src: string;
    icon: IconDefinition;
  }[];
}

export default function Footer({ social }: FooterProps) {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="text-sm font-semibold text-foreground">
            Nakul Sri Kuber K S
          </p>
          <p className="text-xs text-muted-foreground">
            Fullstack Laravel Developer · Coimbatore, TN, India
          </p>
        </div>

        {/* Center Links */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {social.map((link) => (
            <a
              href={link.src}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors"
              aria-label={link.platform}
              key={link.platform}
            >
              <FontAwesomeIcon icon={link.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Back to Top */}
        <div className="flex items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <a
            href="#top"
            onClick={scrollToTop}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-foreground"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}