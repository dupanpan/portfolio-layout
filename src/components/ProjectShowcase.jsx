import { showcaseProjects } from '../data/content'

export default function ProjectShowcase() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mt-[72px] w-full overflow-hidden"
    >
      <h2 id="work-title" className="sr-only">
        Selected Work
      </h2>

      <div className="relative h-[605px] w-full">
        {showcaseProjects.map((project) => (
          <article
            key={project.id}
            aria-label={`${project.title} preview placeholder`}
            className={`showcase-card showcase-card--${project.placement}`}
          >
            <div className="flex h-full flex-col items-center justify-center rounded-[14px] bg-subtle px-8 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Preview placeholder
              </p>
              <h3 className="mt-4 text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                {project.title}
              </h3>
              <p className="mt-2 text-[13px] font-medium leading-[1.5] text-body">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
