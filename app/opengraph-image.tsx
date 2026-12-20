import { socialCard } from '@/components/SocialCard'
import { profile } from '@/content/work'

export const alt = 'Akash Agrawal, Software Engineer in Tempe, Arizona'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return socialCard('Engineering portfolio', profile.subhead)
}
