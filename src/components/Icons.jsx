function OutlineIcon({ children, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function HomeIcon({ className }) {
  return (
    <OutlineIcon className={className}>
      <path d="m3.5 10.5 8.5-7 8.5 7" />
      <path d="M5.5 9.5v10h13v-10" />
      <path d="M10 19.5v-6h4v6" />
    </OutlineIcon>
  )
}

export function GridIcon({ className }) {
  return (
    <OutlineIcon className={className}>
      <rect x="4" y="4" width="6" height="6" rx="1.2" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" />
      <rect x="14" y="14" width="6" height="6" rx="1.2" />
    </OutlineIcon>
  )
}

export function UserIcon({ className }) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.6-4 3.2-6.2 7-6.2s6.4 2.2 7 6.2" />
    </OutlineIcon>
  )
}

export function MailIcon({ className }) {
  return (
    <OutlineIcon className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6L19.5 7" />
    </OutlineIcon>
  )
}

export function SparkIcon({ className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2.5c.7 5.2 2.8 7.3 8 8-5.2.7-7.3 2.8-8 8-.7-5.2-2.8-7.3-8-8 5.2-.7 7.3-2.8 8-8Z" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'size-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </OutlineIcon>
  )
}

export function PlayIcon({ className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="m8 5 11 7-11 7V5Z" />
    </svg>
  )
}

export function PauseIcon({ className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
      <rect x="14" y="5" width="3.5" height="14" rx="1" />
    </svg>
  )
}

export function ChevronDown({ className = 'size-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="m6 9 6 6 6-6" />
    </OutlineIcon>
  )
}

export function ChevronLeft({ className = 'size-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="m15 6-6 6 6 6" />
    </OutlineIcon>
  )
}

export function ChevronRight({ className = 'size-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="m9 6 6 6-6 6" />
    </OutlineIcon>
  )
}

export function CloseIcon({ className = 'size-5' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </OutlineIcon>
  )
}

export function BadgeMark({ tone, className = 'size-3.5' }) {
  if (tone === 'blue') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="8" cy="8" r="4" />
      </svg>
    )
  }

  if (tone === 'green') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M2.5 12.5c5.2.3 10-2.9 11-9-5.5.3-10.4 3-11 9Z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="4.4"
        y="4.4"
        width="7.2"
        height="7.2"
        transform="rotate(45 8 8)"
      />
    </svg>
  )
}
