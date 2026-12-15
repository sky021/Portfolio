import Link from 'next/link'
import { currentProjects, getCaseStudy } from '@/content/work'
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
        <p className="mt-3 text-[16px] leading-relaxed text-ink-600 dark:text-ink-400">
          A live marketplace for graduating students and a hackathon prototype for recovering focus.
        </p>
      </div>

      <ul className="mt-7 grid gap-5 lg:grid-cols-2">
        {currentProjects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={index * 70} className="h-full">
              <article className="surface flex h-full flex-col p-5 sm:p-6">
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
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600 dark:text-ink-400">
                  {project.summary}
                </p>
                <div className="mt-5 flex-1 border-l-2 border-accent-500/40 pl-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    Customer problem
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600 dark:text-ink-400">
                    {project.problem}
                  </p>
                </div>
                {project.caseStudy && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {getCaseStudy(project.caseStudy)?.stack.flatMap((group) =>
                      group.items.map((item) => <span className="chip" key={item}>{item}</span>)
                    )}
                  </div>
                )}
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:text-accent-800 dark:hover:text-accent-200 dark:text-accent-300"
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
                      Read the product case study
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
