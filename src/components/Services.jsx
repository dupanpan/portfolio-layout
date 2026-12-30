import { services } from '../data/content'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="container-page mt-[144px]"
    >
      <SectionHeading id="services-title">{services.heading}</SectionHeading>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.items.map((item) => (
          <article
            key={item.number}
            className="rounded-[20px] border border-line bg-canvas p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              {item.number}
            </p>
            <h3 className="mt-4 text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
              {item.title}
            </h3>
            {item.description ? (
              <p className="mt-3 text-base font-normal leading-[1.7] text-body">
                {item.description}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
