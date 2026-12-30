import { about } from '../data/content'
import SectionHeading from './SectionHeading'

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page mt-[144px]"
    >
      <SectionHeading id="about-title">About</SectionHeading>

      <p className="mt-6 max-w-[700px] text-pretty text-base font-normal leading-[1.7] text-body">
        {about.paragraph.map((segment, index) =>
          segment.underline ? (
            <span
              key={`${segment.text}-${index}`}
              className="underline decoration-line-strong decoration-1 underline-offset-4"
            >
              {segment.text}
            </span>
          ) : (
            <span key={`${segment.text}-${index}`}>{segment.text}</span>
          ),
        )}
      </p>

      <div className="relative mx-auto mt-16 h-[240px] w-full max-w-[540px] sm:h-[470px]">
        <div className="absolute left-1/2 top-0 h-[470px] w-[540px] origin-top -translate-x-1/2 scale-50 sm:static sm:h-[470px] sm:w-[540px] sm:translate-x-0 sm:scale-100">
          {about.polaroids.map((polaroid) => (
            <figure
              key={polaroid.id}
              style={{ transform: `rotate(${polaroid.rotation}deg)` }}
              className={`absolute w-[280px] rounded-[4px] border border-line bg-canvas p-3 pb-16 ${
                polaroid.layer === 'back'
                  ? 'left-2 top-2 z-10'
                  : 'bottom-0 right-0 z-20'
              }`}
            >
              <div
                role="img"
                aria-label={polaroid.description}
                className="flex h-[280px] items-center justify-center bg-subtle px-6 text-center"
              >
                <span
                  aria-hidden="true"
                  className="text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.12em] text-muted"
                >
                  Photo
                  <br />
                  placeholder
                </span>
              </div>
              <figcaption className="absolute inset-x-4 bottom-4 text-left font-hand text-[18px] leading-[1.2] text-ink">
                {polaroid.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
