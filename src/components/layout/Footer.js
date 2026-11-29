import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = siteConfig.lastUpdated.slice(0, 4);

  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {siteConfig.name}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={siteConfig.links.email}
            aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
            className="transition-colors duration-200 hover:text-foreground"
          >
            Email
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile in a new tab"
            className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-foreground"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
              aria-hidden="true"
            />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile in a new tab"
            className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-foreground"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transform-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
