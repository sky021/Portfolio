'use client'

import Link from 'next/link'
import { impactMetrics } from '@/content/work'
import { useCountUp, useRevealOnce } from '@/lib/hooks'

function MetricCard({
  value,
  label,
  detail,
  slug,
  active,
}: {
  value: string
  label: string
  detail?: string
  slug: string
  active: boolean
}) {
  // Animate only a single quantity. Leave ratios and text intact.
  const match = /^([\d,]+(?:\.\d+)?)([%M+]*)$/.exec(value)
  const target = match ? Number(match[1].replaceAll(',', '')) : 0
  const animated = useCountUp(target, active && Boolean(match))
  const precision = match?.[1].split('.')[1]?.length ?? 0
  const display = match && active && animated !== target
    ? animated.toLocaleString('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision })
    : match?.[1] ?? value

  return (
    <Link href={`/work/${slug}`} className="group border-l-2 border-ink-200 pl-4 transition-colors hover:border-accent-600 dark:border-ink-800 dark:hover:border-accent-400">
      <span className="sr-only">{value}</span>
      <p aria-hidden="true" className="font-mono text-xl font-semibold tracking-tight text-ink-900 tabular-nums dark:text-ink-50 min-[400px]:text-2xl sm:text-3xl xl:text-2xl">
        {display}
        <span className="text-accent-600 dark:text-accent-400">{match?.[2]}</span>
      </p>
      <p className="mt-1.5 text-sm font-medium text-ink-800 group-hover:underline dark:text-ink-200">
        {label}
      </p>
      {detail && <p className="mt-0.5 text-[12px] text-ink-500 dark:text-ink-400">{detail}</p>}
    </Link>
  )
}

export default function ImpactMetrics() {
  const [ref, revealed] = useRevealOnce<HTMLDivElement>()

  return (
    <section aria-label="Impact metrics" className="border-y border-ink-200 dark:border-ink-800">
      <div ref={ref} className="container-page py-8 sm:py-10">
        <div className="grid gap-5 sm:grid-cols-3">
          {impactMetrics.map((metric) => (
            <MetricCard
              key={metric.label}
              {...metric}
              active={revealed}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
