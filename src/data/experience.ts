export interface Job {
  company: string
  place: string
  title: string
  points: string[]
  /** YYYY-MM. Leave `end` out for a current job. */
  start: string
  end?: string
}

export const jobs: Job[] = [
  {
    company: 'myGINNE Digitals',
    place: 'full-time',
    title: 'Software Engineer',
    points: [
      'ERP systems: software that brings a company\'s day-to-day operations into one place.',
      'Retail systems: software for running stores and their products.',
      'POS systems: the checkout side, where each sale is recorded.',
    ],
    start: '2026-12',
  },
  {
    company: 'EYouth',
    place: 'Cairo, part-time',
    title: 'Instructor',
    points: [
      'Teaches programming concepts through practical examples and hands-on sessions.',
      'Supports learners with technical questions and coordinates delivery with the training team.',
    ],
    start: '2024-11',
  },
  {
    company: 'Samsamouy',
    place: 'Cairo',
    title: 'Full Stack Developer',
    points: [
      'Built and maintained a gym management website, front end and back end.',
      'Delivered RESTful APIs, authentication and payment gateways with Node.js, React.js, MongoDB and MySQL.',
    ],
    start: '2025-01',
    end: '2025-11',
  },
  {
    company: 'Armstrong',
    place: 'Remote',
    title: 'Web Curriculum Designer',
    points: [
      'Designed Node.js and back-end curricula for middle and high school students.',
      'Created coding activities and lesson plans for different levels.',
    ],
    start: '2025-05',
    end: '2025-12',
  },
  {
    company: 'ISchool',
    place: 'Cairo',
    title: 'Coding Instructor',
    points: [
      'Taught Python and block-based programming in the DEMI Project.',
      'Ran hands-on workshops built around problem solving and small projects.',
    ],
    start: '2024-09',
    end: '2024-10',
  },
  {
    company: 'Elmentor',
    place: 'Cairo',
    title: 'Coordinator',
    points: [
      'Coordinated programs, schedules and communication between instructors and students.',
      'Organized workshops and training events, and managed learning materials.',
    ],
    start: '2024-07',
    end: '2024-09',
  },
]
