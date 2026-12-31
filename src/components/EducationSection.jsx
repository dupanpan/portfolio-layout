import { education, skills } from '../data/content'
import SectionHeading from './SectionHeading'

const skillTones = {
  mint: {
    card: 'border-skill-mint-border bg-skill-mint-bg',
    accent: 'text-skill-mint-ink',
  },
  blue: {
    card: 'border-skill-blue-border bg-skill-blue-bg',
    accent: 'text-skill-blue-ink',
  },
  violet: {
    card: 'border-skill-violet-border bg-skill-violet-bg',
    accent: 'text-skill-violet-ink',
  },
  sand: {
    card: 'border-skill-sand-border bg-skill-sand-bg',
    accent: 'text-skill-sand-ink',
  },
}

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      data-reveal
      className="container-page mt-28"
    >
      <SectionHeading id="education-title">{education.heading}</SectionHeading>

      <div className="mt-8 grid grid-cols-1 gap-y-2 md:grid-cols-[140px_minmax(0,1fr)] md:items-center">
        <p className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-muted tabular-nums">
          {education.date}
        </p>

        <h3 className="text-[20px] font-semibold leading-[1.5] tracking-[-0.015em] text-ink md:text-[22px]">
          {education.school}
        </h3>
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
          {skills.items.map((item) => {
            const tone = skillTones[item.tone] ?? skillTones.mint

            return (
              <article
                key={item.number}
                className={`relative overflow-hidden rounded-[20px] border p-5 ${tone.card}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-3 top-1 text-[72px] font-extrabold leading-none tracking-[-0.055em] opacity-[0.12] ${tone.accent}`}
                >
                  {item.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex size-8 items-center justify-center rounded-full bg-canvas/70 text-[11px] font-semibold leading-none ${tone.accent}`}
                >
                  {item.number}
                </span>
                <h4 className="relative mt-4 text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                  {item.title}
                </h4>
                {item.description ? (
                  <p className="relative mt-3 text-base font-normal leading-[1.7] text-body">
                    {item.description}
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
