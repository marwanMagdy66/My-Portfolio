import { useEffect, useRef, useState, type FormEvent } from 'react'
import styles from './demos.module.css'

const opening = [
  { mine: false, text: 'Is the notification API live?' },
  { mine: true, text: 'Yes, unread ones arrive over the socket.' },
  { mine: false, text: 'Send me one so I can see it.' },
]

export default function ChatDemo() {
  const [messages, setMessages] = useState(opening)
  const [draft, setDraft] = useState('')
  const [unread, setUnread] = useState(2)
  const reply = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(reply.current), [])

  const send = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages((all) => [...all, { mine: true, text }])
    setDraft('')
    clearTimeout(reply.current)
    reply.current = setTimeout(() => {
      setMessages((all) => [...all, { mine: false, text: 'Got it, right away.' }])
      setUnread((n) => n + 1)
    }, 900)
  }

  return (
    <div className={`${styles.panel} ${styles.chat}`}>
      <div className={styles.row}>
        <span className={styles.online}>Sara is online</span>
        <button className={styles.badge} disabled={!unread} onClick={() => setUnread(0)}>
          {unread ? `${unread} unread, mark as read` : 'All read'}
        </button>
      </div>
      <ul className={`${styles.messages} ${styles.grow}`} aria-live="polite">
        {messages.slice(-6).map((message, i) => (
          <li key={messages.length + '-' + i} data-mine={message.mine}>{message.text}</li>
        ))}
      </ul>
      <form className={styles.compose} onSubmit={send}>
        <input aria-label="Message" placeholder="Write a message" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button>Send</button>
      </form>
    </div>
  )
}
