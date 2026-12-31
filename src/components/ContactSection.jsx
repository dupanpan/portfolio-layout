import { contact } from '../data/content'
import SectionHeading from './SectionHeading'

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-reveal
      className="container-page mt-[144px]"
    >
      <SectionHeading id="contact-title">{contact.heading}</SectionHeading>

      <p className="mt-6 max-w-[680px] text-[18px] font-normal leading-[1.7] text-body">
        {contact.copy}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
        <a
          href={`mailto:${contact.email}`}
          className="button-lift inline-flex h-[52px] items-center justify-center rounded-full bg-button px-6 text-[14px] font-semibold leading-[1.2] text-white"
        >
          {contact.ctaLabel}
        </a>
        <a
          href={`mailto:${contact.email}`}
          className="text-[14px] font-medium leading-[1.2] text-body underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink"
        >
          {contact.email}
        </a>
        <a
          href={contact.resumeUrl}
          download="濮丹骐-简历.pdf"
          className="text-[14px] font-medium leading-[1.2] text-body underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink"
        >
          {contact.resumeLabel}
        </a>
      </div>
    </section>
  )
}
