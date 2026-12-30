import { caseStudies } from '../data/content'
import SectionHeading from './SectionHeading'

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="container-page mt-[144px]"
    >
      <SectionHeading id="case-studies-title">
        {caseStudies.heading}
      </SectionHeading>

      <div className="mt-8 grid grid-cols-2 gap-6">
        {caseStudies.items.map((item) => (
          <article
            key={item.id}
            className={`rounded-[20px] border border-line bg-canvas p-3 ${
              item.feature ? 'col-span-2' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className={`flex items-center justify-center rounded-[14px] bg-subtle text-[11px] font-semibold uppercase tracking-[0.12em] text-muted ${
                item.feature ? 'aspect-[896/320]' : 'aspect-[16/10]'
              }`}
            >
              Cover placeholder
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
        ))}
      </div>
    </section>
  )
}
