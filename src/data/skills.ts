export type SkillVisual = 'api' | 'ui' | 'database' | 'access' | 'integrations' | 'patterns'

export interface SkillGroup {
  title: string
  summary: string
  visual: SkillVisual
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Back end',
    summary: 'APIs, services and real-time messaging.',
    visual: 'api',
    items: ['Node.js', 'Express.js', 'NestJS', 'RESTful APIs', 'Microservices', 'Socket.io'],
  },
  {
    title: 'Front end',
    summary: 'Responsive interfaces wired to real APIs.',
    visual: 'ui',
    items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Databases',
    summary: 'Data models that hold up as the product grows.',
    visual: 'database',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL Server', 'Mongoose', 'Sequelize', 'Prisma ORM'],
  },
  {
    title: 'Security',
    summary: 'Who gets in, and what they can do there.',
    visual: 'access',
    items: [
      'JWT', 'Authentication', 'Authorization', 'RBAC', 'Input validation', 'Secure API development',
      'CompTIA Security+ course', 'CompTIA Network+ course', 'CompTIA Linux+ course', 'eJPT course',
    ],
  },
  {
    title: 'Integrations and tools',
    summary: 'Payments, media, sign-in and the daily toolkit.',
    visual: 'integrations',
    items: [
      'Stripe', 'Paymob', 'Cloudinary', 'Google OAuth', 'Email services', 'Git', 'GitHub', 'Postman', 'Apidog', 'npm',
      'AI tools', 'Prompt engineering', 'AI-assisted development',
    ],
  },
  {
    title: 'Languages and engineering',
    summary: 'The fundamentals under every framework.',
    visual: 'patterns',
    items: [
      'C/C++', 'Java', 'Python', 'PHP', 'JavaScript', 'TypeScript', 'OOP', 'Data structures', 'Algorithms',
      'SOLID principles', 'Design patterns', 'Clean code',
    ],
  },
]
