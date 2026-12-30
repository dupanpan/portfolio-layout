import { useState } from 'react'
import { experience } from '../data/content'
import { BadgeMark, ChevronDown } from './Icons'
import SectionHeading from './SectionHeading'

const badgeStyles = {
  blue: 'bg-badge-blue-bg text-badge-blue-ink',
  neutral: 'bg-subtle text-ink',
  green: 'bg-badge-green-bg text-badge-green-ink',
}

export default function WorkExperience() {
  const [openItems, setOpenItems] = useState(() => new Set())

  const toggleItem = (id) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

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
        {experience.items.map((item) => {
          const isOpen = openItems.has(item.id)
          const detailsId = `experience-details-${item.id}`

          return (
            <li key={item.id}>
              <div className="grid grid-cols-1 gap-y-2 md:grid-cols-[140px_minmax(0,1fr)] md:items-start">
                <p className="whitespace-nowrap pt-0.5 text-[13px] font-medium leading-[1.5] text-muted tabular-nums">
                  {item.date}
                </p>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-[16px] font-medium leading-[1.7] text-ink">
                      {item.role}
                    </span>
                    <span
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[12px] font-semibold leading-[1.2] ${badgeStyles[item.badgeTone]}`}
                    >
                      <BadgeMark tone={item.badgeTone} />
                      {item.company}
                    </span>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      onClick={() => toggleItem(item.id)}
                      className="ml-auto inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2 text-[12px] font-medium leading-none text-muted hover:text-ink"
                    >
                      {isOpen ? '收起详情' : '展开详情'}
                      <ChevronDown
                        className={`size-4 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>

                  <div id={detailsId} hidden={!isOpen} className="mt-4">
                    <ul className="space-y-3">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet.label}
                          className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-2 text-[15px] leading-[1.8] text-body"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.78em] block size-1.5 rounded-full bg-line-strong"
                          />
                          <span>
                            <strong className="font-semibold text-ink">
                              {bullet.label}：
                            </strong>
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
