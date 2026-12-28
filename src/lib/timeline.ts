import type { Job } from '@/data/experience'

const quarter = (date: string) => {
  const [year, month] = date.split('-').map(Number)
  return year * 4 + Math.floor((month - 1) / 3)
}
const monthName = (date: string) =>
  new Date(`${date}-01T12:00:00`).toLocaleDateString('en', { month: 'short', year: 'numeric' })

export const jobDates = ({ start, end }: Job) => `${monthName(start)} to ${end ? monthName(end) : 'now'}`

/** One flag per quarter, from the first job until today: was this job active? */
export function jobQuarters(job: Job, all: Job[]) {
  const today = new Date().toISOString().slice(0, 7)
  const first = Math.min(...all.map(({ start }) => quarter(start)))
  const from = quarter(job.start)
  const to = quarter(job.end ?? today)
  return Array.from({ length: quarter(today) - first + 1 }, (_, i) => first + i >= from && first + i <= to)
}
