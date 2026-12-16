import { pageMetadata } from "@/lib/metadata";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, Section, Eyebrow } from "@/components/PageShell";
import { OrbitArtwork } from "@/components/OrbitEditorial";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, projectCategories } from "@/lib/projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: pageMetadata(
      "System Library",
      "Browse RAL’s chronological record of software designs, prototypes and planned systems.",
    ),
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? projects.filter((p) => p.categories.includes(active)) : projects;

  return (
    <PageShell>
      <Section>
        <Eyebrow>Projects / physical intelligence</Eyebrow>
        <h1 className="ral-title mt-6">Research concepts and systems.</h1>
        <article className="mt-10 border-y border-border py-8 ral-split">
          <div><span className="ral-label">Research concept / prototype planned</span><h2 className="ral-title">Orbit</h2><p className="ral-copy">Sound follows you. Four-node audio, acoustic and wireless sensing, and probabilistic spatial awareness.</p><a href="/projects/orbit" className="ral-link mt-5">Explore the research ↗</a></div>
          <figure><OrbitArtwork kind="room"/><figcaption className="ral-caption">AI-generated concept visualization.</figcaption></figure>
        </article>
        <h2 className="ral-title mt-12">Software archive</h2>
        <p className="ral-copy">Earlier software records appear newest first, dated by their first entry in the site source. Statuses reflect the time of documentation.</p>

        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={`rounded-none border px-3.5 py-1.5 text-xs uppercase tracking-wider transition ${
              active === null
                ? "border-primary/60 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            All
          </button>
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-none border px-3.5 py-1.5 text-xs uppercase tracking-wider transition ${
                active === c
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
