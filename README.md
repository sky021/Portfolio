# Akash Agrawal

**Software Engineer in Tempe, Arizona**

[agrawalakash.com](https://agrawalakash.com/) · [Engineering case studies](https://agrawalakash.com/work)

I build software for publishers at NewsGenie. My portfolio covers applied AI, backend engineering and computer vision, with four interactive demos and a live product.

## Independent products

**[Regalia Pass On](https://regaliapasson.com/)** is a live marketplace for students to pass graduation attire on to the next class. I built and launched it using PostgreSQL, Supabase, and Netlify. [Read the product case study](https://agrawalakash.com/work/regalia-pass-on).

**[ReFocus.AI](https://github.com/sky021/FocusWhisper)** is a hackathon prototype that uses real-time nudges to help people recover from distraction. [View on Devpost](https://devpost.com/software/refocus-ai).

## Engineering case studies

At NewsGenie I built [pre-publication regulatory checks](https://agrawalakash.com/work/legal-risk-detection) covering six countries and [automated generation of 34 AI-adoption courses](https://agrawalakash.com/work/ai-course-generation), saving 1,000+ hours annually. Separate access-control tests blocked 96 of 100 test bots in under a second.

At LTIMindtree I worked on [financial systems automation](https://agrawalakash.com/work/financial-middleware) for Citi and [customer data consolidation](https://agrawalakash.com/work/master-data-pipeline) for Avery Dennison.

## What you can run here

Four case studies include an in-browser demo. Each one starts with the problem, then shows the architecture and the tradeoffs.

| Case study | Demo | What it does |
| --- | --- | --- |
| [NL2SQL Agent](https://agrawalakash.com/work/nl2sql-agent) | Real SQL | Replays sample questions and repairs, running the SQL locally |
| [Content protection](https://agrawalakash.com/work/content-protection) | Real encryption | Encrypts an article locally and simulates revocation |
| [LambdaLens](https://agrawalakash.com/work/lambdalens) | Simulation | Compares frame sampling intervals before facial recognition |
| [Particle tracking](https://agrawalakash.com/work/particle-tracking) | Simulation | Illustrates how identity can be recovered after occlusion |

Demos are labeled as real logic, simulation, or an abstracted model. None of them use live production data.

## Run it locally

You need **Node 22.6 or newer**.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build          # production build
npm run start          # serve the production build
npm run lint           # lint
npm run verify         # check SQL, simulations, encryption, and contact handling
npm run verify:contact # simulated provider responses, no email sent
npm run verify:sql     # 61 SQL engine checks
npm run verify:sims    # 50 simulation and crypto checks
```

Run `npx tsc --noEmit` for type checks. Start the production server, then run the route checks in a second terminal. These verify local assets, project social cards and the SHA-256 of the approved resume at `public/Akash_Agrawal.pdf`. Update the expected digest in `scripts/verify-routes.mts` only when replacing the approved file.

```bash
npm run start
npm run verify:routes -- http://127.0.0.1:3000
```

## Environment variables

The site builds without environment variables. The contact form requires all three email settings below. If any are missing or submission fails, visitors keep their draft and can [email me directly](mailto:agrawalakash021@gmail.com). The action does not log submissions. A successful response confirms provider acceptance only.

Copy `.env.example` to `.env.local` if you want to change them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, and social cards |
| `RESEND_API_KEY` | Sends contact form email. Required for form delivery |
| `RESEND_FROM_EMAIL` | Verified sender address |
| `CONTACT_EMAIL` | Where contact form messages go |

## Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS, class-based dark mode
- Zod for form validation, Resend for email
- No extra UI libraries. Icons, diagrams, highlighting, and the SQL engine live in this repo.

## How the repo is organized

```
app/           Pages, metadata, and the contact form
components/    Site UI and the four demos
content/       Shared content for profile, roles, current projects, case studies
lib/           SQL engine, simulations, and encryption
scripts/       Verification checks
legacy/        Previous static site, kept for reference
```

Edit `content/work.ts` to change profile copy, current projects, experience, or case studies. The home page, work index, sitemap, footer, and search palette all read from that file.

Demo logic lives in `lib/` so Node can test it without a browser. The components only render that state.

## Notes

- Reduced-motion settings stop canvas loops and show a settled frame.
- Demos pause when they leave the screen.
- The case studies share a static route template with optional diagrams and demos.
- A small script sets the theme before first paint, so the page does not flash.

## License

See [LICENSE](LICENSE).
