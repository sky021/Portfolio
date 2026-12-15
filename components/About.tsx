import Reveal from '@/components/Reveal'

const principles = [
  {
    title: 'Start with the problem',
    detail:
      'I work backward from who needs the product, what is failing today, and what a useful outcome looks like.',
  },
  {
    title: 'Build for reliability',
    detail:
      'Bounded retries, re-identification after occlusion, and refusing to decrypt before classifying all address what happens when something goes wrong.',
  },
  {
    title: 'Measure what matters',
    detail:
      'RAGAS evaluation on the agent, validation inside the ETL pipeline, SonarQube in the merge path. Standards that run automatically are the ones that hold.',
  },
  {
    title: 'Take ownership beyond the code',
    detail:
      'I took Regalia Pass On from the initial idea through deployment. The next question is how well it works for students.',
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-ink-200 py-20 dark:border-ink-800 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="label-mono">About Me</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 text-balance dark:text-ink-50 sm:text-4xl">
              I enjoy building software that makes a difference.
            </h2>

            <div className="prose-body mt-6">
              <p>
                I&apos;m a software engineer at <strong>NewsGenie</strong>, where I build AI-powered
                products and backend services that help publishers protect their content, identify
                editorial risks, and automate time-consuming workflows.
              </p>
              <p>
                My experience spans enterprise software, data engineering, cloud infrastructure,
                computer vision, and applied AI. At <strong>Arizona State University</strong>, I built a
                system that reduced a 40-hour research workflow to 2 hours. Before that, at LTIMindtree,
                I worked on financial systems for Citi and enterprise data pipelines for Avery Dennison,
                helping solve problems involving millions of customer records.
              </p>
              <p>
                Outside work, I enjoy identifying everyday problems and building products around them.
                One of those products is <strong>Regalia Pass On</strong>, a marketplace I launched to
                help students access affordable graduation attire.
              </p>
              <p>
                I earned my master&apos;s in Computer Science from Arizona State University in December
                2025. I&apos;m based in Tempe, Arizona, and open to relocating for opportunities where
                I can solve meaningful engineering problems, take ownership, and build products that
                people genuinely find useful.
              </p>
            </div>
          </div>

          <div>
            <p className="label-mono mb-6">How I work</p>
            <ul className="space-y-5">
              {principles.map((principle, index) => (
                <li key={principle.title}>
                  <Reveal delay={index * 70}>
                    <div className="border-l-2 border-accent-500/40 pl-4">
                      <h3 className="text-[15px] font-semibold text-ink-900 dark:text-ink-50">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600 dark:text-ink-400">
                        {principle.detail}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
