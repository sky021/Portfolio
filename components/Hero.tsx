import Image from 'next/image'
import Link from 'next/link'
import HeroBackdrop from '@/components/HeroBackdrop'
import { profile, regalia } from '@/content/work'
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from '@/components/icons'

/**
 * Server-rendered hero. Entrance animation is pure CSS so nothing here needs to
 * ship as a client component.
 */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-16">
      {/* Backdrop: output from the portfolio's simplified tracking simulation. */}
      <div
        className="pointer-events-none absolute -top-8 right-0 -z-10 hidden h-[380px] w-[40%] lg:block"
        aria-hidden="true"
      >
        <HeroBackdrop />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <div>
            <p className="animate-fade-up label-mono flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 shrink-0" />
              {profile.location}
            </p>

            <h1
              className="animate-fade-up mt-4 text-4xl font-bold tracking-tight text-ink-900 text-balance dark:text-ink-50 sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              {profile.name}
            </h1>

            <p
              className="animate-fade-up mt-3 text-xl font-semibold text-accent-700 dark:text-accent-300 sm:text-2xl"
              style={{ animationDelay: '140ms' }}
            >
              {profile.headline}
            </p>

            <p
              className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 text-pretty dark:text-ink-400"
              style={{ animationDelay: '200ms' }}
            >
              {profile.subhead}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '260ms' }}
            >
              <Link href="/#work" className="btn-primary !px-3 sm:!px-5">
                Explore my work
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={profile.links.resume}
                download="Akash_Agrawal_Resume.pdf"
                rel="noopener noreferrer"
                className="btn-ghost !px-3 sm:!px-5"
              >
                <DownloadIcon className="h-4 w-4" />
                Download resume
              </a>
              <Link href="/#contact" className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300">
                Get in touch
              </Link>
              <div className="flex items-center gap-1">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg p-2.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:hover:bg-ink-800 dark:hover:text-ink-100"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg p-2.5 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:hover:bg-ink-800 dark:hover:text-ink-100"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <p className="mt-5 text-[15px] text-ink-600 dark:text-ink-300">
              I also launched{' '}
              <a className="font-semibold text-accent-700 underline underline-offset-4 dark:text-accent-300" href={regalia.links[0].href}>
                {regalia.title}
              </a>, a marketplace for ASU graduates.
            </p>
          </div>

          <div className="animate-fade-up order-first w-24 md:order-none md:w-full" style={{ animationDelay: '180ms' }}>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-ink-200 bg-ink-100 dark:border-ink-800 dark:bg-ink-900">
              <Image
                src="/images/Photo.png"
                alt={profile.name}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 768px) 220px, 96px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
