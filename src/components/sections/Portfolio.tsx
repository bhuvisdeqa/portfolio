import Image from "next/image";
import { projects, type Project } from "@/data/site";
import { Container, Tag } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const themes: Record<Project["theme"], { card: string; preview: string; previewText: string }> = {
  blue: {
    card: "from-orange-50 via-stone-50 to-rose-100",
    preview: "from-stone-700 via-blue-600 to-rose-500",
    previewText: "text-white/80",
  },
  lavender: {
    card: "from-white via-rose-50 to-stone-100",
    preview: "from-slate-100 via-rose-200 to-stone-300",
    previewText: "text-ink/60",
  },
  sunset: {
    card: "from-rose-200 via-pink-100 to-orange-100",
    preview: "from-stone-950 via-rose-700 to-orange-400",
    previewText: "text-white/80",
  },
  ember: {
    card: "from-orange-50 via-white to-stone-100",
    preview: "from-white to-white",
    previewText: "text-ink/55",
  },
  rose: {
    card: "from-rose-50 via-white to-orange-50",
    preview: "from-rose-200 via-pink-100 to-orange-100",
    previewText: "text-ink/55",
  },
};

function ProjectCard({ project }: { project: Project }) {
  const t = themes[project.theme];
  const name = [project.title, project.titleAccent].filter(Boolean).join(" ");
  const preview = project.image && project.imageIsLogo ? (
    <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl bg-white p-10 shadow-lg ring-1 ring-ink/10">
      <Image src={project.image} alt={`${name} logo`} sizes="320px" className="h-auto max-h-full w-auto max-w-[70%] object-contain" />
    </div>
  ) : project.image ? (
    <Image
      src={project.image}
      alt={`${name} website`}
      sizes="(min-width: 768px) 45vw, 90vw"
      className="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-lg ring-1 ring-ink/10"
    />
  ) : (
    <div
      className={`flex aspect-[16/10] w-full flex-col justify-between rounded-2xl bg-gradient-to-br p-5 shadow-lg ring-1 ring-ink/10 sm:p-7 ${t.preview} ${t.previewText}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[11px]">
        <span>Test run</span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="size-1.5 rounded-full bg-emerald-400" /> All checks passed
        </span>
      </div>
      <ul className="space-y-1.5 sm:space-y-2.5">
        {project.tags.map((tag) => (
          <li key={tag} className="flex items-center gap-2.5 text-xs font-medium sm:text-sm">
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-emerald-400/90 text-ink sm:size-5">
              <Icon name="check" className="size-3" />
            </span>
            {tag}
          </li>
        ))}
      </ul>
      <p className="font-display text-lg font-extrabold leading-none tracking-tight sm:text-2xl">{name}</p>
    </div>
  );

  return (
    <article className={`grid grid-cols-[minmax(0,1fr)] gap-6 rounded-3xl bg-gradient-to-br p-4 sm:p-6 md:grid-cols-2 md:items-center ${t.card}`}>
      <div className="p-2 sm:p-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink/45">{project.client}</p>
        <h3 className="mt-3 text-balance text-[clamp(1.6rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-ink">
          {project.title}
          {project.titleAccent && <span className="font-serif font-normal italic"> {project.titleAccent}</span>}
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60">{project.description}</p>
        {project.points && (
          <ul className="mt-3 max-w-sm space-y-1.5 text-sm leading-relaxed text-ink/60">
            {project.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-ink/35" />
                {pt}
              </li>
            ))}
          </ul>
        )}
        {project.tags.length > 0 && (
          <ul className="mt-6 flex max-w-sm flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Visit site <Icon name="arrow-up-right" className="size-4" />
          </a>
        )}
      </div>
      {preview}
    </article>
  );
}

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative mx-3 overflow-hidden rounded-[28px] bg-ink pb-10 sm:mx-4 sm:pb-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(217,119,87,0.55),rgba(157,23,77,0.15)_55%,transparent_80%)]"
      />
      <Container inPanel className="relative">
        <h2 className="pt-6 text-center text-[clamp(2.25rem,13.5vw,11.5rem)] font-display font-extrabold uppercase leading-none tracking-[-0.02em] text-white">
          Portfolio
        </h2>
        <div className="relative -mt-[clamp(0.75rem,3.5vw,2.75rem)] space-y-4 sm:space-y-5">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
