import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projectsData } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { ImageMaskReveal } from "@/components/motion/ImageMaskReveal";
import { ProjectCard } from "@/components/motion/ProjectCard";
import { MagneticButton } from "@/components/motion/MagneticButton";

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2 text-sm">
      {project.liveUrl && (
        <MagneticButton strength={0.18} maxOffset={5}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live demo for ${project.title} in a new tab`}
            className="group/link inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 font-medium text-accent-foreground transition-colors duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none"
          >
            <span>Live Demo</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </a>
        </MagneticButton>
      )}

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} repository on GitHub in a new tab`}
          className="group/link inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors duration-200 hover:border-accent/50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none"
        >
          <Code2
            className="h-4 w-4 text-muted transition-colors duration-200 group-hover/link:text-accent"
            aria-hidden="true"
          />
          <span>GitHub</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent motion-reduce:transform-none"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border/80 bg-surface/25"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal
          scroll
          className="mb-12 border-b border-border/80 pb-8 sm:mb-16"
        >
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="tabular-nums text-accent">03</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="text-muted">Projects</span>
          </div>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Featured Projects
          </h2>
        </Reveal>

        <div className="divide-y divide-border/80 border-b border-border/80">
          {projectsData.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, "0");
            const imageFirstOnDesktop = index % 2 === 0;

            return (
              <ProjectCard
                key={project.slug}
                className={`group grid gap-8 py-14 first:pt-4 last:pb-6 sm:gap-10 sm:py-20 lg:items-center lg:gap-14 ${
                  imageFirstOnDesktop
                    ? "lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]"
                    : "lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]"
                }`}
              >
                {/* Project Screenshot (~55% width on desktop, always first on mobile) */}
                <div
                  className={
                    imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                  }
                >
                  <ImageMaskReveal
                    delay={0.05}
                    className="overflow-hidden rounded-lg border border-border/80 bg-surface transition-colors duration-300 group-hover:border-accent/40"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1280}
                      height={800}
                      priority={index === 0}
                      data-mask-media
                      data-project-image
                      className="aspect-[16/10] w-full object-cover object-top will-change-transform"
                    />
                  </ImageMaskReveal>
                </div>

                {/* Project Details (~45% width on desktop, always second on mobile) */}
                <Reveal
                  scroll
                  staggerSelector="[data-project-detail]"
                  stagger={0.06}
                  className={`space-y-5 sm:space-y-6 ${
                    imageFirstOnDesktop
                      ? "lg:order-2 lg:pl-2"
                      : "lg:order-1 lg:pr-2"
                  }`}
                >
                  <div
                    data-project-detail
                    className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase"
                  >
                    <span className="tabular-nums text-accent">
                      {projectNumber}
                    </span>
                    <span className="h-px w-8 bg-border" aria-hidden="true" />
                    <span className="text-muted">{project.category}</span>
                  </div>

                  <div data-project-detail className="space-y-3">
                    <h3
                      data-project-title
                      className="text-2xl font-semibold tracking-[-0.025em] text-foreground transition-colors duration-200 will-change-transform group-hover:text-accent sm:text-3xl lg:text-4xl"
                    >
                      {project.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  {project.tech && project.tech.length > 0 && (
                    <ul
                      data-project-detail
                      aria-label={`${project.title} technology stack`}
                      className="flex flex-wrap gap-2 pt-1"
                    >
                      {project.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div data-project-detail>
                    <ProjectLinks project={project} />
                  </div>
                </Reveal>
              </ProjectCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
