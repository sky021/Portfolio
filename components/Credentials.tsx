import { credentials } from '@/content/work'
import { AwardIcon } from '@/components/icons'
import Reveal from '@/components/Reveal'

export default function Credentials() {
  return (
    <section className="container-page pb-16 pt-10">
      <h2 className="text-2xl font-bold tracking-tight dark:text-ink-50">Achievements</h2>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2">
        {credentials.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 60} className="flex gap-3">
              <AwardIcon className="mt-1 h-5 w-5 shrink-0 text-accent-700 dark:text-accent-400" />
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">{item.detail}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
