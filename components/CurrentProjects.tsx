import Link from 'next/link'
import Image from 'next/image'
import { currentProjects } from '@/content/work'
import { ArrowUpRightIcon } from '@/components/icons'
import Reveal from '@/components/Reveal'

export default function CurrentProjects() {
  return (
    <section aria-labelledby="current-projects-heading">
      <div className="max-w-2xl">
        <p className="label-mono">Selected work</p>
        <h2
          id="current-projects-heading"
          className="mt-3 text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-3xl"
        >
          Independent Products
        </h2>
      </div>

      <ul className="mt-7 space-y-7">
        {currentProjects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={index * 70} className="h-full">
              <article className={project.caseStudy ? 'grid items-center gap-6 md:grid-cols-2 lg:gap-12' : 'border-t border-ink-200 pt-6 dark:border-ink-800'}>
                <div>
                  <span className={`w-fit rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                    project.status === 'Live product'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'text-ink-600 dark:text-ink-300'
                  }`}>
                    {project.status}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-ink-900 dark:text-ink-50">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-600 dark:text-ink-400">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={project.caseStudy ? 'btn-primary' : 'inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300'}
                      >
                        {link.label}
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ))}
                    {project.caseStudy && (
                      <Link
                        href={`/work/${project.caseStudy}`}
                        className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
                      >
                        Read case study
                      </Link>
                    )}
                  </div>
                </div>
                {project.caseStudy && (
                  <Image
                    src="/images/regalia.png"
                    alt="Regalia Pass On homepage showing how ASU graduates find, request, and hand off regalia"
                    width={1440}
                    height={940}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="rounded-xl border shadow-sm"
                  />
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
