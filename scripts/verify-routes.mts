/**
 * Smoke-checks a running server: every route renders, every asset referenced by
 * the site actually exists, and unknown paths still 404.
 *
 * The original site shipped with a missing public/ directory, so broken asset
 * references are the specific regression this guards against.
 *
 * Usage:
 *   npm run build && npm run start -- -p 3111
 *   npm run verify:routes -- http://127.0.0.1:3111
 *
 * Defaults to 127.0.0.1 rather than localhost: Next binds IPv4, and on hosts
 * where localhost resolves to ::1 first every request would fail to connect.
 */

import { createHash } from 'node:crypto'
import { caseStudies, currentProjects, impactMetrics, profile, roles } from '../content/work.ts'

const base = (process.argv[2] ?? 'http://127.0.0.1:3000').replace(/\/$/, '')

type Expectation = {
  path: string
  status?: number
  contentType?: string
  /** Substrings that must appear in a text response. */
  contains?: string[]
}

const expectations: Expectation[] = [
  {
    path: '/',
    contentType: 'text/html',
    contains: [
      profile.headline.replaceAll('&', '&amp;'),
      'https://regaliapasson.com/',
      '/work/regalia-pass-on',
      'Independent Products',
      'Selected work',
      'Graduate Research Assistant',
      'B.E. Computer Science',
      profile.links.resume,
      'Experience',
      ...currentProjects.map((project) => project.title),
    ],
  },
  {
    path: '/work',
    contentType: 'text/html',
    contains: ['/opengraph-image', 'Engineering Case Studies', ...caseStudies.map((study) => `/work/${study.slug}`), ...currentProjects.map((project) => project.title)],
  },
  ...caseStudies.map((study) => ({
    path: `/work/${study.slug}`,
    contentType: 'text/html',
    contains: [study.title, `/work/${study.slug}/opengraph-image`],
  })),
  ...caseStudies.map((study) => ({
    path: `/work/${study.slug}/opengraph-image`,
    contentType: 'image/png',
  })),
  { path: '/sitemap.xml', contentType: 'xml', contains: ['<urlset', ...caseStudies.map((study) => `/work/${study.slug}</loc>`)] },
  { path: '/robots.txt', contentType: 'text/plain', contains: ['Sitemap:'] },
  { path: '/opengraph-image', contentType: 'image/' },
  { path: '/Akash_Agrawal.pdf', contentType: 'application/pdf' },
  { path: '/monogram.svg', contentType: 'image/svg' },
  { path: '/this-route-does-not-exist', status: 404 },
]

let passed = 0
const failures: string[] = []

function report(ok: boolean, label: string, detail = '') {
  if (ok) {
    passed += 1
    console.log(`  ok    ${label}`)
  } else {
    failures.push(`${label}${detail ? `: ${detail}` : ''}`)
    console.log(`  FAIL  ${label}${detail ? `: ${detail}` : ''}`)
  }
}

console.log(`\nchecking ${base}\n`)

for (const expectation of expectations) {
  const expectedStatus = expectation.status ?? 200
  let response: Response

  try {
    response = await fetch(base + expectation.path)
  } catch (error) {
    report(false, `${expectation.path} responds`, (error as Error).message)
    continue
  }

  report(
    response.status === expectedStatus,
    `${expectation.path} → ${expectedStatus}`,
    response.status === expectedStatus ? '' : `got ${response.status}`
  )

  const contentType = response.headers.get('content-type') ?? ''

  if (expectation.contentType) {
    report(
      contentType.includes(expectation.contentType),
      `${expectation.path} content-type`,
      contentType.includes(expectation.contentType) ? '' : `got "${contentType}"`
    )
  }

  if (expectation.path === '/Akash_Agrawal.pdf') {
    const hash = createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex')
    report(hash === '3b38ef41f1e302366b33558c8de7a6e3fda377b38f1186c7839420c7eaa8f36f', 'approved resume SHA-256', hash)
    continue
  }

  const body = contentType.startsWith('image/') || contentType.includes('pdf') ? '' : await response.text()

  for (const needle of expectation.contains ?? []) {
    report(body.includes(needle), `${expectation.path} contains "${needle}"`)
  }

  if (expectation.path === '/work/lambdalens') {
    report(!/50% lower|90%\+ accuracy|cost reduction/i.test(body), 'LambdaLens excludes superseded metrics')
  }
  if (expectation.path === '/') {
    report(!/terraform/i.test(JSON.stringify(roles)), 'current experience stacks')
    for (const { slug, value, label } of impactMetrics) {
      const study = caseStudies.find((item) => item.slug === slug)
      report(!!study?.outcomes.some((item) => item.value === value && item.label === label), `impact matches ${slug}`)
    }
    const experience = body.match(/<section id="experience"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? ''
    for (const slug of roles.flatMap((role) => role.caseStudies)) {
      report(experience.includes(`href="/work/${slug}"`), `experience links to ${slug}`)
    }
  }

  if (expectation.path === '/work') {
    const main = body.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? ''
    for (const study of caseStudies) {
      const count = main.split(`href="/work/${study.slug}"`).length - 1
      report(count === 1, `one index link for ${study.slug}`, `found ${count}`)
    }
    report(main.includes('mAP') && main.includes('AI-adoption'), 'metric capitalization')
  }

  // Any local asset the page references must resolve. This is what caught the
  // original 404ing images.
  if (contentType.includes('text/html')) {
    if (expectedStatus === 200) {
      const resumeLinks = [...body.matchAll(/<a\b[^>]*\bhref="([^"]+\.pdf)"[^>]*>/gi)]
      const hasResume = (section: string) => section.includes(`href="${profile.links.resume}"`)
      const header = body.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? ''
      const footer = body.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? ''
      report(hasResume(header) && hasResume(footer) && resumeLinks.every((link) => link[1] === profile.links.resume),
        `${expectation.path} header and footer use the approved PDF path`)
      const imagePath = expectation.path.startsWith('/work/') ? expectation.path + '/opengraph-image' : '/opengraph-image'
      for (const tag of ['og:image', 'twitter:image']) {
        const url = body.match(new RegExp(`<meta (?:property|name)="${tag}" content="([^"]+)"`))?.[1]
        report(!!url && new URL(url, base).pathname === imagePath, `${expectation.path} ${tag} points to ${imagePath}`)
      }
    }
    const assets = new Set<string>()
    for (const match of body.matchAll(/(?:src|href)="(\/[^"?#]*\.(?:png|jpe?g|svg|webp|ico|pdf|css|js))/g)) {
      assets.add(match[1])
    }

    // Images rendered through next/image are requested via the optimizer, which
    // carries the real path in a query parameter. Without unwrapping these, the
    // profile photo, the asset most likely to go missing, goes unchecked.
    for (const match of body.matchAll(/\/_next\/image\?([^"]+)"/g)) {
      const url = new URLSearchParams(match[1].replace(/&amp;/g, '&')).get('url')
      if (url?.startsWith('/')) assets.add(url)
    }

    for (const asset of assets) {
      const assetResponse = await fetch(base + asset, { method: 'GET' })
      report(
        assetResponse.ok,
        `${expectation.path} asset ${asset}`,
        assetResponse.ok ? '' : `got ${assetResponse.status}`
      )
    }
  }
}

console.log(`\n${passed} passed, ${failures.length} failed\n`)
if (failures.length > 0) process.exit(1)
