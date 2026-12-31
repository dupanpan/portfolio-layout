import { caseStudies } from '../data/content'
import SectionHeading from './SectionHeading'

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      data-reveal
      className="container-page mt-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <SectionHeading id="case-studies-title">
          {caseStudies.heading}
        </SectionHeading>
        <p className="pb-1 text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-muted">
          抖音 / 小红书 · {caseStudies.items.length} 个主页
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {caseStudies.items.map((item, index) => (
          <article
            key={item.id}
            className="flex flex-col rounded-[20px] border border-line bg-canvas p-3"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] bg-subtle">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-canvas/95 px-3 py-2 text-[11px] font-semibold leading-none text-ink shadow-[0_10px_24px_rgba(25,23,22,0.10)]">
                {item.platform}
              </span>
            </div>

            <div className="flex flex-1 flex-col px-3 pb-4 pt-5">
              <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-muted">
                <span>{item.category}</span>
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-2 text-balance text-[22px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] font-normal leading-[1.7] text-body">
                {item.summary}
              </p>
              <div className="mt-auto pt-6">
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4">
                  {item.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-muted">
                        {stat.label}
                      </dt>
                      <dd className="mt-1.5 text-[24px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
