import { notFound } from 'next/navigation'
import { socialCard } from '@/components/SocialCard'
import { getCaseStudy } from '@/content/work'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  return socialCard(study.title, study.tagline)
}
