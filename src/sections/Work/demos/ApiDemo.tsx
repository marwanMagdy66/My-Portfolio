import { useState } from 'react'
import styles from './demos.module.css'

const routes = [
  { method: 'POST', path: '/auth/login', status: '200 OK', body: { token: 'eyJhbGciOi...' } },
  { method: 'GET', path: '/products', status: '200 OK', body: { products: [{ name: 'Desk lamp', stock: 12 }] } },
  { method: 'POST', path: '/orders', status: '201 Created', body: { order: { status: 'pending', payment: 'stripe' } } },
  { method: 'PATCH', path: '/users/me', status: '200 OK', body: { message: 'Profile updated' } },
]

export default function ApiDemo() {
  const [picked, setPicked] = useState(1)
  const [sent, setSent] = useState<number | null>(null)
  const response = sent === null ? null : routes[sent]

  return (
    <div className={`${styles.panel} ${styles.api}`}>
      <div className={styles.routes}>
        {routes.map((route, i) => (
          <button key={route.path} aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <span className={styles.method}>{route.method}</span>
            {route.path}
          </button>
        ))}
      </div>
      <pre className={`${styles.response} ${styles.grow}`} aria-live="polite">
        {response
          ? `${response.status}\n${JSON.stringify(response.body, null, 2)}`
          : 'Pick a route and send a request.'}
      </pre>
      <button className={styles.send} onClick={() => setSent(picked)}>Send request</button>
    </div>
  )
}
