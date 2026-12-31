import { contact } from '../data/content'

export default function SiteFooter() {
  return (
    <footer data-reveal className="container-page mt-16 border-t border-line py-8">
      <div className="flex items-center justify-between gap-6">
        <p className="text-[13px] font-normal leading-[1.5] text-muted">
          {contact.copyright}
        </p>
        <a
          href="#top"
          className="text-[13px] font-medium leading-[1.5] text-body underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink"
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}
