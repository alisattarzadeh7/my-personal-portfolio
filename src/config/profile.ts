export const profile = {
  name: 'Ali Sattarzadeh',
  title: 'Frontend Engineering Lead',
  company: 'Alibaba Travels',
  role: 'Lead Frontend Engineer',
  location: 'Mashhad, Iran',
  education: {
    degree: 'Bachelor of Science in Computer Science',
    school: 'The Islamic Azad University',
    location: 'Mashhad, Razavi Khorasan, Iran',
    years: '2016 – 2020',
  },
  language: { name: 'English', proficiency: 'Professional working proficiency' },
  github: 'https://github.com/alisattarzadeh7',
  linkedin: 'https://www.linkedin.com/in/ali-sattarzadeh-3078151a1',
  email: 'alisattarzadeh71@gmail.com',
  cv: '/ali-sattarzadeh-cv.pdf',
  invitation:
    'I’m open to international frontend engineering and leadership roles, including opportunities that involve relocation.',
}
export const contactLinks = [
  { name: 'GitHub', href: profile.github },
  { name: 'LinkedIn', href: profile.linkedin },
  { name: 'Email', href: profile.email && 'mailto:' + profile.email },
].filter((link) => link.href)
export const impact = [
  ['8+', 'Years of experience'],
  ['5', 'Teams supported'],
  ['20+', 'Engineers mentored'],
  ['6', 'Independent micro-apps'],
] as const
export const expertise = [
  ['Frontend engineering', 'TypeScript, React, Next.js, Astro, Vue.js and Nuxt.js'],
  ['Frontend architecture', 'System design, microfrontends, server-side rendering and monorepos'],
  ['Web performance', 'Core Web Vitals, web observability, bundle optimization and hydration'],
  ['Design systems', 'Accessible components, Storybook, HeroUI, Tailwind CSS and CSS variables'],
  [
    'Motion & visualization',
    'Layout and gesture animations with Framer Motion, Chart.js, Apache ECharts and ApexCharts',
  ],
  [
    'Engineering leadership',
    'Technical strategy, hiring, mentoring, performance reviews and career development',
  ],
  ['Backend engineering', 'Node.js, Fastify, NestJS, FastAPI, Laravel and relational databases'],
  ['AI engineering', 'Retrieval-augmented generation, semantic search, Qdrant, FastEmbed and MCP'],
  ['Infrastructure', 'GitLab CI/CD, Docker and Kubernetes'],
] as const

export const selectedProjects = [
  {
    title: 'Home Microfrontend',
    year: 2026,
    description:
      'I built a travel discovery homepage with server-side rendering. I integrated product APIs and Strapi content so travelers could explore flights, hotels, other accommodation and trains.',
    tools: ['React 19', 'TypeScript', 'TanStack Start', 'Strapi'],
  },
  {
    title: 'Landing Pages Microfrontend',
    year: 2025,
    description:
      'I built a multilingual landing page platform for travel content. Reusable page builder components let editors assemble pages in a CMS, and server-side rendering made the content available to search engines in the initial HTML.',
    tools: ['Astro', 'React', 'TypeScript', 'SSR'],
  },
  {
    title: 'Offline Sales Management Platform',
    year: 2024,
    description:
      'I developed the interfaces for order management, payment processing and role-based access. I used Pinia and TanStack Vue Query for state and data, with automated tests in Vitest and Cypress.',
    tools: ['Vue 3', 'TypeScript', 'Pinia', 'TanStack Vue Query', 'Vitest', 'Cypress'],
  },
] as const

export const career = [
  {
    company: profile.company,
    location: 'Tehran, Iran',
    role: profile.role,
    dates: 'Oct 2024 – Present',
    summary:
      'I set frontend strategy and engineering standards across five teams and mentor 20+ frontend engineers. I oversee recruitment, technical interviews, performance reviews and promotion decisions, and develop individual career plans with engineers.',
  },
  {
    company: profile.company,
    location: 'Tehran, Iran',
    role: 'Senior Frontend Developer',
    dates: 'Jun 2023 – Oct 2024',
    summary:
      'I joined Alibaba Travels as a senior developer in June 2023 and was promoted to Lead Frontend Engineer in October 2024.',
  },
  {
    company: 'Hotelian.com',
    location: 'Mashhad, Iran',
    role: 'Senior Frontend Developer',
    dates: 'Apr 2022 – Apr 2023',
    summary:
      'I developed B2C and B2B hotel booking flows in React, Next.js and TypeScript, from search and availability to sign-in, reservations and payments. I also contributed reusable components for managing bookings, agencies, users, content, reporting and role-based access.',
  },
  {
    company: 'Satrex',
    location: 'Mashhad, Iran',
    role: 'Senior Full Stack Developer',
    dates: 'Sep 2018 – Mar 2022',
    summary:
      'Two other engineers and I designed the Laravel backend and database schema for a cryptocurrency exchange. I built trading, wallet, deposit, withdrawal and transaction features, plus right-to-left web interfaces and an Ionic app with market charts, two-factor authentication, notifications and onboarding.',
  },
]
export const fieldData = {
  before: { period: 'Jun 14 – Jul 11', LCP: 4587, INP: 822, CLS: 0.33 },
  after: { period: 'Nov 8 – Dec 5', LCP: 1501, INP: 178, CLS: 0 },
} as const
export const vitals = [
  {
    name: 'LCP',
    full: 'Largest Contentful Paint',
    max: 5000,
    good: 2500,
    unit: ' ms',
    digits: 0,
    detail:
      'When the largest visible image or text block renders. Both resource discovery and main-thread work can delay this moment.',
  },
  {
    name: 'INP',
    full: 'Interaction to Next Paint',
    max: 1000,
    good: 200,
    unit: ' ms',
    digits: 0,
    detail:
      'How long a near-worst interaction takes to reach the next paint, including input delay, event handling and presentation.',
  },
  {
    name: 'CLS',
    full: 'Cumulative Layout Shift',
    max: 0.4,
    good: 0.1,
    unit: '',
    digits: 2,
    detail:
      'A unitless measure of unexpected movement, based on the largest burst of layout shifts during a visit.',
  },
] as const
