export default function SectionHeading({ id, children, className = '' }) {
  return (
    <h2
      id={id}
      className={`text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-ink ${className}`}
    >
      {children}
    </h2>
  )
}
