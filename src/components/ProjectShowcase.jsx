import { useEffect, useState } from 'react'
import { showcaseProjects } from '../data/content'
import {
  ChevronLeft,
  ChevronRight,
  PauseIcon,
  PlayIcon,
} from './Icons'

const AUTOPLAY_INTERVAL = 6000
const INITIAL_ACTIVE_INDEX = Math.max(
  0,
  showcaseProjects.findIndex((project) => project.id === 'showreel'),
)

export default function ProjectShowcase({ onPlay, isPaused = false }) {
  const count = showcaseProjects.length
  const [activeIndex, setActiveIndex] = useState(INITIAL_ACTIVE_INDEX)
  const [isHovered, setIsHovered] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(() =>
    typeof window === 'undefined'
      ? true
      : !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const isRotationPaused = isPaused || isHovered || !isAutoPlaying

  useEffect(() => {
    if (isRotationPaused) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count)
    }, AUTOPLAY_INTERVAL)

    return () => window.clearInterval(timer)
  }, [activeIndex, count, isRotationPaused])

  const setSlide = (index) => {
    setActiveIndex(((index % count) + count) % count)
  }

  const playProject = (project, index) => {
    setActiveIndex(index)
    onPlay(project.video)
  }

  const slides = [-1, 0, 1].map((offset) => {
    const index = (activeIndex + offset + count) % count
    return {
      index,
      project: showcaseProjects[index],
      position: offset === 0 ? 'center' : offset === -1 ? 'left' : 'right',
    }
  })

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      aria-roledescription="carousel"
      data-reveal
      className="mt-14 w-full overflow-x-clip"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2 id="work-title" className="sr-only">
        Selected Work
      </h2>

      <div className="showcase-stage">
        {slides.map(({ project, position, index }) => (
          <article
            key={project.id}
            aria-label={`${project.title}视频`}
            className={`showcase-card showcase-card--${position}`}
          >
            <button
              type="button"
              onClick={() => playProject(project, index)}
              aria-label={`播放${project.title}`}
              title={project.title}
              className="relative block h-full w-full overflow-hidden rounded-[14px] bg-subtle text-left"
            >
              <img
                src={project.poster}
                alt=""
                className="h-full w-full object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-ink/5" />
              <span
                aria-hidden="true"
                className="showcase-play absolute left-1/2 top-1/2 inline-flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas/95 text-ink shadow-[0_14px_40px_rgba(25,23,22,0.18)]"
              >
                <PlayIcon className="size-5 translate-x-[1px]" />
              </span>
              {position === 'center' ? (
                <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-canvas/95 px-3.5 py-2 text-[12px] font-semibold leading-none text-ink">
                  {project.title}
                </span>
              ) : null}
            </button>
          </article>
        ))}
      </div>

      <div
        role="group"
        aria-label="作品轮播控制"
        className="mt-5 flex items-center justify-center gap-2.5"
      >
        <button
          type="button"
          onClick={() => setSlide(activeIndex - 1)}
          aria-label="上一个作品"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors duration-200 hover:border-line-strong hover:bg-subtle lg:size-9"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div role="group" aria-label="选择作品" className="flex items-center gap-0.5">
          {showcaseProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSlide(index)}
              aria-label={`切换到${project.title}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              className="group inline-flex h-10 w-7 items-center justify-center lg:h-9 lg:w-6"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  activeIndex === index
                    ? 'w-6 bg-ink'
                    : 'w-1.5 bg-line-strong group-hover:bg-muted'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSlide(activeIndex + 1)}
          aria-label="下一个作品"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors duration-200 hover:border-line-strong hover:bg-subtle lg:size-9"
        >
          <ChevronRight className="size-4" />
        </button>

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line" />

        <button
          type="button"
          onClick={() => {
            if (isAutoPlaying) {
              setIsAutoPlaying(false)
            } else {
              setIsAutoPlaying(true)
              setIsHovered(false)
            }
          }}
          aria-label={isAutoPlaying ? '暂停自动轮播' : '继续自动轮播'}
          className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors duration-200 hover:border-line-strong hover:bg-subtle lg:size-9"
        >
          {isAutoPlaying ? (
            <PauseIcon className="size-4" />
          ) : (
            <PlayIcon className="size-4 translate-x-[1px]" />
          )}
        </button>
      </div>
    </section>
  )
}
