import { caseStudies } from '../data/content'
import { PlayIcon } from './Icons'
import SectionHeading from './SectionHeading'

export default function CaseStudies({ onPlay }) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      data-reveal
      className="container-page mt-[144px]"
    >
      <SectionHeading id="case-studies-title">
        {caseStudies.heading}
      </SectionHeading>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {caseStudies.items.map((item) => {
          const imagePosition =
            item.imagePosition === 'top' ? 'object-top' : 'object-center'

          return (
            <article
              key={item.id}
              className={`rounded-[20px] border border-line bg-canvas p-3 ${
                item.feature ? 'md:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden rounded-[14px] bg-subtle ${
                  item.feature ? 'aspect-[896/320]' : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${imagePosition}`}
                />

                {item.video ? (
                  <button
                    type="button"
                    onClick={() => onPlay(item.video)}
                    aria-label={`播放${item.video.title}`}
                    className="case-video-button absolute inset-0 flex items-center justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className="case-video-play inline-flex size-14 items-center justify-center rounded-full bg-canvas/95 text-ink shadow-[0_14px_40px_rgba(25,23,22,0.18)]"
                    >
                      <PlayIcon className="size-5 translate-x-[1px]" />
                    </span>
                  </button>
                ) : null}
              </div>

              <div className="px-3 pb-4 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {item.category}
                </p>
                <h3 className="mt-2 text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[680px] text-base font-normal leading-[1.7] text-body">
                  {item.summary}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
