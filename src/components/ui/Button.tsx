import type { AnchorHTMLAttributes } from 'react'
import styles from './Button.module.css'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'solid' | 'ghost'
}

/** Pill-shaped link. Links to other sites open in a new tab and show an arrow. */
export default function Button({ variant = 'solid', className = '', children, ...rest }: Props) {
  const external = /^https?:/.test(rest.href ?? '')
  return (
    <a
      className={`${styles.button} ${styles[variant]} ${className}`}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      {...rest}
    >
      {children}
      {external && <ExternalIcon />}
    </a>
  )
}

export function ExternalIcon() {
  return (
    <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M1.5 8.5l7-7M3 1.5h5.5V7" />
    </svg>
  )
}
