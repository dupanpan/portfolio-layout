import { showcaseProjects } from '../data/content'
import { PlayIcon } from './Icons'

export default function ProjectShowcase({ onPlay }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mt-[72px] w-full overflow-x-clip"
    >
      <h2 id="work-title" className="sr-only">
        Selected Work
      </h2>

      <div className="showcase-stage">
        {showcaseProjects.map((project) => (
          <article
            key={project.id}
            aria-label={`${project.title}视频`}
            className={`showcase-card showcase-card--${project.placement}`}
          >
            <button
              type="button"
              onClick={() => onPlay(project.video)}
              aria-label={`播放${project.title}`}
              title={project.title}
              className="relative block h-full w-full overflow-hidden rounded-[14px] bg-subtle text-left"
            >
              <img
                src={project.poster}
                alt=""
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-ink/5"
              />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 inline-flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas/95 text-ink shadow-[0_14px_40px_rgba(25,23,22,0.18)]"
              >
                <PlayIcon className="size-5 translate-x-[1px]" />
              </span>
              {project.placement === 'center' ? (
                <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-canvas/95 px-3.5 py-2 text-[12px] font-semibold leading-none text-ink">
                  {project.title}
                </span>
              ) : null}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
