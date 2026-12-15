'use client'

import { impactMetrics } from '@/content/work'
import { useCountUp, useRevealOnce } from '@/lib/hooks'

function MetricCard({
  value,
  label,
  detail,
  active,
}: {
  value: string
  label: string
  detail?: string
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
    <div className="border-l border-ink-200 pl-4 dark:border-ink-800">
      <p className="font-mono text-xl font-semibold tracking-tight text-ink-900 tabular-nums dark:text-ink-50 min-[400px]:text-2xl sm:text-3xl xl:text-2xl">
        {display}
        <span className="text-accent-600 dark:text-accent-400">{match?.[2]}</span>
      </p>
      <p className="mt-1.5 text-sm font-medium text-ink-800 dark:text-ink-200">
        {label}
      </p>
      {detail && <p className="mt-0.5 text-[12px] text-ink-500 dark:text-ink-400">{detail}</p>}
    </div>
  )
}

export default function ImpactMetrics() {
  const [ref, revealed] = useRevealOnce<HTMLDivElement>()

  return (
    <section aria-label="Impact metrics" className="border-y border-ink-200 dark:border-ink-800">
      <div ref={ref} className="container-page py-12 sm:py-16">
        <p className="label-mono mb-8">Impact metrics</p>
        <div className="grid grid-cols-2 gap-y-8 gap-x-6 sm:grid-cols-3 xl:grid-cols-6">
          {impactMetrics.map((metric) => (
            <MetricCard
              key={metric.label}
              value={metric.value}
              label={metric.label}
              detail={metric.detail}
              active={revealed}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
