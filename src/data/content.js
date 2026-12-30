export const navItems = [
  { href: '#top', label: 'Home', icon: 'home' },
  { href: '#work', label: 'Work', icon: 'grid' },
  { href: '#about', label: 'About', icon: 'user' },
  { href: '#contact', label: 'Contact', icon: 'mail' },
]

export const header = {
  ctaLabel: "Let's talk",
  ctaHref: '#contact',
}

export const hero = {
  name: 'Avery Lane',
  headlineTop: "Hi, I'm Avery Lane.",
  headlineRolePrefix: 'Designer &',
  headlineRoleSuffix: 'Developer',
  lead:
    'I shape clear, expressive digital experiences and build them with care—turning complex ideas into products that feel effortless.',
  primaryCta: { label: 'View my work', href: '#work' },
  status: 'Open to select projects',
  avatarPlaceholder: 'Portrait placeholder',
}

export const showcaseProjects = [
  {
    id: 'form-field',
    title: 'Form & Field',
    description: 'Monochrome studio preview',
    placement: 'left',
  },
  {
    id: 'wildwood-journal',
    title: 'Wildwood Journal',
    description: 'Editorial outdoor-travel landing page',
    placement: 'center',
  },
  {
    id: 'sunroom',
    title: 'Sunroom',
    description: 'Light app-interface preview',
    placement: 'right',
  },
]

export const about = {
  heading: 'About',
  paragraph: [
    {
      text: "I'm Avery, a designer and front-end developer drawn to the ",
    },
    { text: 'quiet details', underline: true },
    {
      text: ' that make digital products feel considered. My work moves between interface design, visual systems and the web, always looking for the ',
    },
    { text: 'simplest way', underline: true },
    { text: ' to make an idea clear.' },
  ],
  polaroids: [
    {
      id: 'polaroid-moments',
      caption: 'Small moments, kept close.',
      description: 'Polaroid placeholder — teal vintage car interior',
      rotation: -8,
      layer: 'back',
    },
    {
      id: 'polaroid-light',
      caption: 'Chase the light.',
      description: 'Polaroid placeholder — mountain lake at dusk',
      rotation: 7,
      layer: 'front',
    },
  ],
}

export const experience = {
  heading: 'Work Experience',
  items: [
    {
      date: '2023 — Present',
      role: 'Lead Product Designer at',
      company: 'Aperture',
      badgeTone: 'blue',
    },
    {
      date: '2021 — 2023',
      role: 'Senior UI/UX Designer at',
      company: 'Northfield',
      badgeTone: 'neutral',
    },
    {
      date: '2019 — 2021',
      role: 'Product Designer at',
      company: 'Greenhouse',
      badgeTone: 'green',
    },
  ],
}

export const caseStudies = {
  heading: 'Selected Case Studies',
  items: [
    {
      id: 'tidewater',
      category: 'Brand and booking experience',
      title: 'Tidewater',
      summary:
        'A calm booking journey for a coastal retreat, built around clear decisions and a quieter pace.',
      feature: true,
    },
    {
      id: 'hearth',
      category: 'Finance dashboard',
      title: 'Hearth',
      summary: 'A planning dashboard that makes everyday money decisions easier to read.',
      feature: false,
    },
    {
      id: 'field-notes',
      category: 'Editorial system',
      title: 'Field Notes',
      summary: 'A flexible editorial layout for stories, observations, and long-form reading.',
      feature: false,
    },
  ],
}

export const services = {
  heading: 'How I Can Help',
  items: [
    {
      number: '01',
      title: 'Product Design',
      description:
        'Interfaces shaped around real user needs, from early flows to polished screens.',
    },
    {
      number: '02',
      title: 'Design Systems',
      description:
        'Reusable tokens, components, and rules that keep a product coherent as it grows.',
    },
    {
      number: '03',
      title: 'Front-End Development',
      description:
        'Accessible, responsive builds that stay true to the design.',
    },
    {
      number: '04',
      title: 'Brand & Art Direction',
      description:
        'A clear visual voice for digital products, from type to image to interaction.',
    },
  ],
}

export const contact = {
  heading: 'Have a thoughtful project in mind?',
  copy: "Tell me what you're making, and I'll get back to you within two working days.",
  ctaLabel: 'Say hello',
  email: 'hello@example.com',
  copyright: '© 2026 Avery Lane. Designed and built with care.',
}
