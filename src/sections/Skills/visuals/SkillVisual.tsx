import type { ReactNode } from 'react'
import type { SkillVisual as Name } from '@/data/skills'
import styles from './SkillVisual.module.css'

const Api = () => (
  <pre className={styles.code}>
    <i>@Post</i>(<b>'/orders'</b>){'\n'}
    <i>@Roles</i>(<b>'student'</b>){'\n'}
    <i>async</i> create(@Body() dto) {'{\n'}
    {'  '}<i>const</i> order ={'\n'}
    {'    '}<i>await</i> this.orders.create(dto){'\n'}
    {'  '}<i>return</i> {'{ id: order.id }\n}'}
  </pre>
)

const Ui = () => (
  <div className={styles.ui}>
    <div className={styles.side}>{[0, 1, 2, 3].map((i) => <span key={i} data-on={i === 1} />)}</div>
    <div className={styles.main}>
      <strong>My courses</strong>
      <div className={styles.tiles}>{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} data-on={i % 4 === 0} />)}</div>
    </div>
  </div>
)

const table = (name: string, rows: string[]) => (
  <div className={styles.table}>
    <strong>{name}</strong>
    {rows.map((row) => <span key={row}>{row}</span>)}
  </div>
)
const Database = () => (
  <div className={styles.schema}>
    {table('users', ['id', 'email', 'role'])}
    {table('orders', ['id', 'user_id', 'status'])}
    {table('courses', ['id', 'title', 'price'])}
  </div>
)

const access: [string, number[]][] = [
  ['Admin', [1, 1, 1, 1]],
  ['Instructor', [1, 1, 1, 0]],
  ['Student', [1, 0, 0, 0]],
  ['Guest', [0, 0, 0, 0]],
]
const Access = () => (
  <div className={styles.access}>
    <strong>Who can do what</strong>
    {['', 'Read', 'Create', 'Edit', 'Delete'].map((head) => <span key={head} className={styles.head}>{head}</span>)}
    {access.map(([role, can]) => [
      <span key={role}>{role}</span>,
      ...can.map((ok, i) => <span key={role + i} className={styles.cell} data-on={Boolean(ok)} />),
    ])}
  </div>
)

const Integrations = () => (
  <div className={styles.hub}>
    <svg viewBox="0 0 300 200"><path d="M150 100L60 45M150 100L240 45M150 100L60 155M150 100L240 155" /></svg>
    <b>API</b>
    {['Stripe', 'Cloudinary', 'Google OAuth', 'Email'].map((name) => <span key={name}>{name}</span>)}
  </div>
)

const Patterns = () => (
  <div className={styles.tree}>
    <svg viewBox="0 0 300 200">
      <path d="M150 40L85 100M150 40L215 100M85 100L50 160M85 100L120 160M215 100L180 160M215 100L250 160" />
      {[[150, 40, 8], [85, 100, 4], [215, 100, 12], [50, 160, 2], [120, 160, 6], [180, 160, 10], [250, 160, 14]].map(([x, y, n], i) => (
        <g key={n} data-on={i === 0 || i === 2 || i === 5}>
          <circle cx={x} cy={y} r="19" />
          <text x={x} y={y + 5}>{n}</text>
        </g>
      ))}
    </svg>
  </div>
)

const visuals: Record<Name, () => ReactNode> = {
  api: Api, ui: Ui, database: Database, access: Access, integrations: Integrations, patterns: Patterns,
}

/** The drawing on each card of the skills stack. */
export default function SkillVisual({ name }: { name: Name }) {
  const Visual = visuals[name]
  return <Visual />
}
