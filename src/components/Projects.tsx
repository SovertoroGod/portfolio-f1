import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { GitHubMark, SoonTag } from "@/components/Cta";
import { garage, profile, projects, type Project } from "@/site-data";
import { cn } from "@/lib/utils";

function Status({ status }: { status: Project["status"] }) {
  if (status === "Soon") {
    return (
      <span className="inline-flex items-center gap-2 border border-dashed border-line px-2 py-1 font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
        <SoonTag />
        In the works
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 border border-rb-yellow/70 px-2 py-1 font-mono text-[0.62rem] tracking-[0.2em] text-rb-yellow uppercase">
      <span aria-hidden className="telemetry-dot size-1.5 rounded-full bg-rb-yellow" />
      Live
    </span>
  );
}

function CarNumber({ number }: { number: string }) {
  return (
    <span className="relative flex size-16 shrink-0 items-center justify-center bg-navy-900 font-display text-2xl font-bold text-ice ring-1 ring-line">
      {number}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-rb-red" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-rb-yellow" />
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={cn(
        "plate relative overflow-hidden",
        project.status === "Soon" && "border-dashed",
      )}
    >
      <span aria-hidden className="stripes absolute inset-y-0 left-0 w-1.5 opacity-80" />
      <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
        <div className="flex items-start gap-5">
          <CarNumber number={project.number} />
          <div className="hidden flex-col items-start gap-2 lg:flex">
            <span className="font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
              Chassis
            </span>
            <Status status={project.status} />
            <span className="font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
              {project.year}
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 lg:hidden">
            <Status status={project.status} />
            <span className="font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
              {project.year}
            </span>
          </div>
          <h3 className="mt-4 text-3xl leading-tight font-bold text-ice sm:text-4xl lg:mt-0">
            {project.name}
          </h3>
          <p className="mt-2 font-display text-base tracking-[0.06em] text-rb-yellow">
            {project.tagline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ice/85">{project.detail}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="border border-line bg-navy-900/80 px-3 py-1.5 font-display text-[0.74rem] tracking-[0.08em] text-ice/85"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link inline-flex items-center gap-2 font-display text-[0.74rem] font-semibold tracking-[0.16em] uppercase transition-colors"
              >
                <span className={index === 0 ? "text-rb-yellow" : "text-ice"}>{link.label}</span>
                {index === 0 ? (
                  <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                ) : (
                  <GitHubMark className="size-4" />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative border-t border-line py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "url('/assets/texture-carbon.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
        }}
      />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Machinery"
          title="Cars in the garage"
          lead="Things I have built end to end — the interface, the service behind it, the data it keeps and the server it runs on."
        />

        <ol className="mt-14 space-y-14">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 90}>
              <li>
                <ProjectCard project={project} />
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            <span className="font-mono text-[0.65rem] tracking-[0.24em] text-rb-yellow uppercase">
              Also running
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {garage.map((repo) => (
                <li key={repo.name}>
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-[0.7rem] tracking-[0.14em] text-steel uppercase transition-colors hover:text-ice"
                  >
                    {repo.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-auto inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-ice uppercase transition-colors hover:text-rb-yellow"
            >
              <GitHubMark className="size-4" />
              All repos
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
