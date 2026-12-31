import { hero } from '../data/content'
import { SparkIcon } from './Icons'

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-page pt-16"
    >
      <img
        src={hero.avatarSrc}
        alt={hero.avatarAlt}
        width="88"
        height="88"
        className="size-[88px] rounded-full border border-line bg-subtle object-cover object-[center_32%]"
      />

      <h1
        id="hero-title"
        className="mt-6 text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink md:text-[54px] lg:text-[62px] xl:text-[70px]"
      >
        <span className="block whitespace-nowrap">{hero.headlineTop}</span>
        <span className="mt-3 flex items-center whitespace-nowrap">
          <span>{hero.headlineRolePrefix}</span>
          <span
            aria-hidden="true"
            className="mx-3 inline-flex size-[0.68em] shrink-0 items-center justify-center rounded-[0.15em] bg-ink text-canvas"
          >
            <SparkIcon className="size-[0.45em]" />
          </span>
          <span>{hero.headlineRoleSuffix}</span>
        </span>
      </h1>

      <p className="mt-6 max-w-[680px] text-pretty text-[16px] font-normal leading-[1.7] text-body md:text-[18px]">
        {hero.lead}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={hero.primaryCta.href}
          className="button-lift inline-flex h-[52px] items-center justify-center rounded-full bg-button px-6 text-[14px] font-semibold leading-[1.2] text-white"
        >
          {hero.primaryCta.label}
        </a>
        <span className="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-4 text-[13px] font-medium leading-[1.5] text-mint-ink">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-mint-dot"
          />
          {hero.status}
        </span>
      </div>
    </section>
  )
}
