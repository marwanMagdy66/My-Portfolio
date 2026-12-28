import { ExternalIcon } from '@/components/ui/Button'
import Topo from '@/components/ui/Topo'
import { certificates, degree, softSkills, training } from '@/data/education'
import { jobs } from '@/data/experience'
import { jobDates, jobQuarters } from '@/lib/timeline'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" data-section="experience" data-tone="theme" className={styles.experience}>
      <Topo tone="theme" />
      <div className={styles.inner}>
        <h2>Experience</h2>
        <ol className={styles.jobs}>
          {jobs.map((job) => (
            <li key={job.company} className={styles.job}>
              <p className={styles.soft}>{job.company}, {job.place}</p>
              <h3>{job.title}</h3>
              <ul className={styles.points}>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className={styles.dates}>{jobDates(job)}</p>
              <div className={styles.bar} aria-hidden>
                {jobQuarters(job, jobs).map((on, i) => <span key={i} data-on={on} />)}
              </div>
            </li>
          ))}
        </ol>

        <h2 className={styles.second}>Education and training</h2>
        <div className={styles.learning}>
          <div className={styles.degree}>
            <p>{degree.school}</p>
            <h3>{degree.title}</h3>
            <p>{degree.detail}</p>
          </div>
          <ul className={styles.training}>
            {training.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <span className={styles.soft}>{item.date}</span>
                <p className={styles.soft}>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.lists}>
          <div>
            <h3>Certificates</h3>
            <ul>
              {certificates.map(({ title, href }) => (
                <li key={title}>
                  <a href={href} target="_blank" rel="noreferrer">{title} <ExternalIcon /></a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>How I work</h3>
            <ul>{softSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
