import { useState } from 'react'
import styles from './demos.module.css'

const roles = {
  Admin: [
    ['Users', 'Manage every account and its role', 'Full access'],
    ['Courses', 'Oversee what gets published', 'Full access'],
    ['Orders and payments', 'Follow Paymob transactions', 'Full access'],
  ],
  Instructor: [
    ['My courses', 'Create and edit courses', 'Own courses'],
    ['Lessons', 'Upload videos through Cloudinary', 'Own courses'],
    ['Enrollments', 'See who joined each course', 'Read only'],
  ],
  Student: [
    ['Browse courses', 'Find a course and enroll', 'Read only'],
    ['Checkout', 'Pay securely with Paymob', 'Own orders'],
    ['My lessons', 'Watch the courses you joined', 'Enrolled only'],
  ],
}
type Role = keyof typeof roles

export default function CoursesDemo() {
  const [role, setRole] = useState<Role>('Admin')
  return (
    <div className={`${styles.panel} ${styles.courses}`}>
      <strong>See the dashboard as</strong>
      <div className={styles.tabs}>
        {(Object.keys(roles) as Role[]).map((name) => (
          <button key={name} aria-pressed={name === role} onClick={() => setRole(name)}>{name}</button>
        ))}
      </div>
      <ul className={`${styles.courseList} ${styles.grow}`}>
        {roles[role].map(([title, detail, access]) => (
          <li key={title}>
            <span><b>{title}</b><small>{detail}</small></span>
            <span className={styles.tag}>{access}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
