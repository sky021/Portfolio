import Reveal from '@/components/Reveal'

export default function About() {
  return (
    <section id="about" className="border-t border-ink-200 py-14 dark:border-ink-800 sm:py-20">
      <div className="container-page">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-bold tracking-tight">About me</h2>
          <div className="prose-body max-w-2xl">
            <p>
              I started out in India building enterprise software for international clients.
              When I moved to Arizona for my master’s in computer science, my work took me
              from customer records to the movement of soil.
            </p>
            <p>
              Civil engineers at ASU needed to see how particles moved under a vehicle’s weight.
              My part was figuring out how to follow a single speck through thousands of others.
            </p>
            <p>
              These days I work with publishers at NewsGenie. I also build things for my own
              community. Regalia Pass On started with a simple question. Why buy a new gown
              when someone who just graduated has one sitting in a closet?
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
