import eprovaCategories from '@/assets/images/projects/eprova-categories.webp'
import eprovaHome from '@/assets/images/projects/eprova-home.webp'
import eprovaOutfits from '@/assets/images/projects/eprova-outfits.webp'
import eprovaStyle from '@/assets/images/projects/eprova-style.webp'
import lmsCatalog from '@/assets/images/projects/lms-catalog.webp'
import lmsCourse from '@/assets/images/projects/lms-course.webp'
import lmsHome from '@/assets/images/projects/lms-home.webp'
import lmsTopics from '@/assets/images/projects/lms-topics.webp'

export interface Shot {
  src: string
  label: string
}

export type ProjectId = 'eprova' | 'lms' | 'ecommerce' | 'chat'

export interface Project {
  id: ProjectId
  name: string
  kind: string
  summary: string
  stack: string[]
  live?: string
  code: string
  /** Screenshots of the live site. Projects without a front end get an interactive demo instead. */
  shots?: Shot[]
  /** Page tint behind the card, card colour, card text and muted text. */
  colors: { page: string; card: string; text: string; muted: string }
}

export const projects: Project[] = [
  {
    id: 'eprova',
    name: 'E-Prova',
    kind: 'AI-powered e-commerce',
    summary:
      'An online store where shoppers try clothes on virtually. A Flask AI model does the try-on, and my Node.js API moves images between it and the store, alongside sign-in, products, orders and Stripe payments.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Cloudinary', 'Stripe', 'JWT', 'Multer', 'Nodemailer', 'Flask'],
    live: 'https://e-prova-ten.vercel.app/e-prova/home',
    code: 'https://github.com/marwanMagdy66/E-Prova',
    shots: [
      { src: eprovaHome, label: 'Storefront' },
      { src: eprovaCategories, label: 'Categories' },
      { src: eprovaStyle, label: 'AI style ideas' },
      { src: eprovaOutfits, label: 'Shop outfits' },
    ],
    colors: { page: '#d6ccf7', card: '#1c1553', text: '#f3f0ff', muted: '#b9afe6' },
  },
  {
    id: 'lms',
    name: 'LMS',
    kind: 'Learning management system',
    summary:
      'A full stack learning platform with separate dashboards for admins, instructors and students. It covers courses, video lessons, orders, Paymob payments and enrollments, with role-based access and Argon2 password hashing.',
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'Cloudinary', 'Paymob', 'JWT', 'Argon2', 'Supabase'],
    live: 'https://lms-frontend-flame-nu.vercel.app/',
    code: 'https://github.com/marwanMagdy66/LMS-SYSTEM',
    shots: [
      { src: lmsHome, label: 'Home' },
      { src: lmsTopics, label: 'Topics' },
      { src: lmsCatalog, label: 'Course catalog' },
      { src: lmsCourse, label: 'Course page' },
    ],
    colors: { page: '#cfe9f6', card: '#bbe2f5', text: '#0b2733', muted: '#3d6172' },
  },
  {
    id: 'ecommerce',
    name: 'E-commerce API',
    kind: 'Back end for an online store',
    summary:
      'RESTful APIs for products, users, orders and authentication. MongoDB models built to scale, Cloudinary for product media and Stripe for payments.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Stripe', 'Cloudinary'],
    code: 'https://github.com/marwanMagdy66/Ecommerce-backend',
    colors: { page: '#eee3d3', card: '#2a1a11', text: '#fbeedd', muted: '#c9b39d' },
  },
  {
    id: 'chat',
    name: 'Real-time chat',
    kind: 'Messaging and notifications',
    summary:
      'Instant messaging with online user tracking. Notifications arrive live over Socket.IO and keep their read and unread status, behind JWT sign-in.',
    stack: ['Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'JWT'],
    code: 'https://github.com/marwanMagdy66/real-time-chat-app',
    colors: { page: '#cdeed8', card: '#12523b', text: '#effcf4', muted: '#a5d3bd' },
  },
]
