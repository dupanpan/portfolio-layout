import { header, navItems } from '../data/content'
import { GridIcon, HomeIcon, MailIcon, UserIcon } from './Icons'

const iconMap = {
  home: HomeIcon,
  grid: GridIcon,
  user: UserIcon,
  mail: MailIcon,
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-canvas pt-7">
      <div className="container-page flex justify-center">
        <nav
          aria-label="Primary"
          className="flex items-center gap-1 rounded-full border border-line bg-canvas p-1 pl-2"
        >
          {navItems.map((item) => {
            const Icon = iconMap[item.icon]

            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-subtle"
              >
                <Icon className="size-5" />
              </a>
            )
          })}

          <a
            href={header.ctaHref}
            className="button-lift ml-1 inline-flex h-11 items-center justify-center rounded-full bg-button px-5 text-[14px] font-semibold leading-[1.2] text-white"
          >
            {header.ctaLabel}
          </a>
        </nav>
      </div>
    </header>
  )
}
