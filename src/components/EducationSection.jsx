import { education } from '../data/content'
import SectionHeading from './SectionHeading'

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="container-page mt-[144px]"
    >
      <SectionHeading id="education-title">{education.heading}</SectionHeading>

      <div className="mt-8 grid grid-cols-1 gap-y-2 md:grid-cols-[140px_minmax(0,1fr)] md:items-start">
        <p className="whitespace-nowrap pt-0.5 text-[13px] font-medium leading-[1.5] text-muted tabular-nums">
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
    </section>
  )
}
