export const profile = {
  name: 'Ali Sattarzadeh',
  title: 'Lead Frontend Engineer | Frontend Platform Engineering',
  company: 'Alibaba Travels',
  role: 'Lead Frontend Engineer & Frontend Chapter Lead',
  location: 'Mashhad, Iran',
  education: {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Islamic Azad University (IAU)',
    location: 'Mashhad, Razavi Khorasan, Iran',
    years: '2016 – 2020',
  },
  language: { name: 'English', proficiency: 'Professional working proficiency' },
  github: 'https://github.com/alisattarzadeh7',
  linkedin: 'https://www.linkedin.com/in/ali-sattarzadeh-3078151a1',
  email: 'alisattarzadeh71@gmail.com',
  cvFilename: 'Ali_Sattarzadeh_Frontend_Engineering_Lead.pdf',
  cv: '/ali-sattarzadeh-cv.pdf',
  invitation:
    'I’m open to international roles in frontend leadership and platform engineering, including relocation.',
}
export const contactLinks = [
  { name: 'GitHub', href: profile.github },
  { name: 'LinkedIn', href: profile.linkedin },
  { name: 'Email', href: profile.email && 'mailto:' + profile.email },
].filter((link) => link.href)
export const impact = [
  ['6', 'Independent micro-apps', 'microfrontend-architecture'],
  ['40+', 'A/B experiments', 'experimentation'],
  ['+2 points', 'Homepage conversion', 'experimentation/#results'],
  ['78%', 'Lower mobile p75 INP', 'web-performance'],
] as const

export const expertise = [
  [
    'Architecture & system design',
    'Microfrontends, server-side rendering, monorepos, shared authentication and release boundaries',
  ],
  [
    'Growth & experimentation',
    'GrowthBook, A/B testing, feature flags, audience targeting, progressive rollouts and conversion analysis',
  ],
  [
    'Performance engineering',
    'Core Web Vitals, real user monitoring, bundle analysis, code splitting and React hydration',
  ],
  [
    'Technical leadership',
    'Technical strategy, engineering standards, hiring, mentoring, performance reviews and promotions',
  ],
  ['Frontend engineering', 'TypeScript, React, Next.js, Astro, Vue and Nuxt'],
  [
    'Design systems',
    'Accessible interaction patterns, Storybook, HeroUI, Tailwind CSS and CSS variables',
  ],
  [
    'Backend & infrastructure',
    'Node.js, Fastify, NestJS, Laravel, Redis, GitLab CI/CD, Docker and Kubernetes',
  ],
  ['AI engineering', 'Python, FastAPI, retrieval-augmented generation, Qdrant, FastEmbed and MCP'],
  [
    'Motion & data visualization',
    'Framer Motion, gesture and layout animation, Apache ECharts, Chart.js and ApexCharts',
  ],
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
] as const

export const career = [
  {
    company: profile.company,
    location: 'Tehran, Iran',
    role: profile.role,
    dates: 'Oct 2024 – Present',
    summary:
      'I set technical strategy and engineering standards across five product teams. Alongside hands-on work on the platform, I mentor 20+ engineers, lead technical interviews and oversee performance reviews, promotions and individual career plans.',
  },
  {
    company: profile.company,
    location: 'Tehran, Iran',
    role: 'Senior Frontend Developer',
    dates: 'Jun 2023 – Oct 2024',
    summary:
      'I designed frontend architecture and built reusable interfaces for travel products. Alibaba Travels promoted me to Lead Frontend Engineer in October 2024.',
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
  after: { period: 'Nov 8 – Dec 5', LCP: 1501, INP: 180, CLS: 0 },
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
