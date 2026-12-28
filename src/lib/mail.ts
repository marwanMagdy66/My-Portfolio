import { profile } from '@/data/profile'

export interface ProjectRequest {
  name: string
  need: string
  timeframe: string
}

/** Opens the visitor's mail app with the sentence they completed. */
export function projectMailto({ name, need, timeframe }: ProjectRequest) {
  const subject = `New project: ${need}`
  const body = `Hi ${profile.firstName}, I'm ${name}. I need ${need} within ${timeframe}.`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
