export const degree = {
  school: 'Helwan University',
  title: 'B.Sc. in Computers and Artificial Intelligence',
  detail: 'Computer Science department, class of 2025. GPA 3.35 / 4.00, Very Good.',
}

export const training = [
  {
    title: 'MERN stack, NTI',
    date: 'Jul to Sep 2024',
    detail: '80 hours of Node.js, Express.js, MongoDB and React, finished with a full stack portfolio website.',
  },
  {
    title: 'Cybersecurity, ITI',
    date: 'Aug to Sep 2023',
    detail: 'Networking fundamentals and advanced networking, ethical hacking, cybersecurity ethics, Palo Alto Essentials and FortiGate NSE 4.',
  },
  {
    title: 'Startup internship, ITIDA',
    date: '45 hours',
    detail: 'Business models, startup development and strategy, with a business plan as the final project.',
  },
]

const post = (slug: string) => `https://www.linkedin.com/posts/marwan-magdy-31a619232_${slug}`

export const certificates = [
  { title: 'Cyber Security, 120 hours, ITI', href: post('iti-iti-cybersecurity-activity-7140363393839833088-AVUL') },
  { title: 'Startup summer internship, ITIDA', href: post('itida-innovegypt2023-itida-activity-7099516857522556929-Ed2k') },
  { title: 'Problem solving, MSP student activity', href: post('problemsolving-activity-6977563454551261185-_uXC') },
  { title: 'Web development track, Egypt FWD', href: post('webdevelopment-fwd-activity-6946640149237624832-8vBa') },
  { title: 'Network Fundamentals, ITI and Mahara-Tech', href: post('network-tech-iti-activity-7076680465637609472-H1PB') },
]

export const softSkills = [
  'Problem solving and analytical thinking',
  'Effective communication',
  'Teamwork and collaboration',
  'Time management and organization',
  'Adaptability and continuous learning',
  'Working independently and taking ownership',
]
