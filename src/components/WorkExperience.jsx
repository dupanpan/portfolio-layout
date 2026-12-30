import { experience } from '../data/content'
import { BadgeMark } from './Icons'
import SectionHeading from './SectionHeading'

const badgeStyles = {
  blue: 'bg-badge-blue-bg text-badge-blue-ink',
  neutral: 'bg-subtle text-ink',
  green: 'bg-badge-green-bg text-badge-green-ink',
}

export default function WorkExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container-page mt-16"
    >
      <SectionHeading id="experience-title">
        {experience.heading}
      </SectionHeading>

      <ul className="mt-8 space-y-6">
        {experience.items.map((item) => (
          <li key={`${item.company}-${item.date}`}>
            <div className="grid grid-cols-[140px_minmax(0,1fr)] items-center">
              <p className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-muted tabular-nums">
                {item.date}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[16px] font-medium leading-[1.7] text-ink">
                  {item.role}
                </span>
                <span
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[12px] font-semibold leading-none ${badgeStyles[item.badgeTone]}`}
                >
                  <BadgeMark tone={item.badgeTone} />
                  {item.company}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
