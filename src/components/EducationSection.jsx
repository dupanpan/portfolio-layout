import { education, skills } from '../data/content'
import SectionHeading from './SectionHeading'

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      data-reveal
      className="container-page mt-[144px]"
    >
      <SectionHeading id="education-title">{education.heading}</SectionHeading>

      <div className="mt-8 grid grid-cols-1 gap-y-2 md:grid-cols-[140px_minmax(0,1fr)] md:items-center">
        <p className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-muted tabular-nums">
          {education.date}
        </p>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-[20px] font-semibold leading-[1.5] tracking-[-0.015em] text-ink md:text-[22px]">
            {education.school}
          </h3>
          <span className="text-[15px] font-normal leading-[1.7] text-body md:text-base">
            {education.degree}
          </span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-y-4 md:grid-cols-[140px_minmax(0,1fr)] md:items-start">
        <h3
          id="skills-title"
          className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-muted md:pt-5"
        >
          {skills.heading}
        </h3>

        <div
          role="group"
          aria-labelledby="skills-title"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {skills.items.map((item) => (
            <article
              key={item.number}
              className="rounded-[20px] border border-line bg-canvas p-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                {item.number}
              </p>
              <h4 className="mt-4 text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                {item.title}
              </h4>
              {item.description ? (
                <p className="mt-3 text-base font-normal leading-[1.7] text-body">
                  {item.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
