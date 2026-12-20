/**
 * Single source of truth for every piece of portfolio content.
 *
 * Components read from here rather than embedding copy in JSX, so the resume
 * and the site can be kept in sync from one place.
 */

export type DemoKey = 'nl2sql' | 'lambdalens' | 'tracking' | 'revocation'

export type DiagramNodeKind =
  | 'client'
  | 'gateway'
  | 'compute'
  | 'store'
  | 'model'
  | 'queue'
  | 'security'

export type DiagramNode = {
  id: string
  label: string
  sublabel?: string
  /** Zero-based grid column. */
  col: number
  /** Zero-based grid row. */
  row: number
  kind: DiagramNodeKind
}

export type DiagramEdge = {
  from: string
  to: string
  label?: string
  /** Renders as a dashed, animated line for async or event-driven hops. */
  async?: boolean
}

export type Diagram = {
  cols: number
  rows: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  caption?: string
}

export type Metric = {
  value: string
  label: string
  detail?: string
}

export type Decision = {
  title: string
  choice: string
  rationale: string
  tradeoff: string
}

export type CaseStudy = {
  slug: string
  title: string
  tagline: string
  context: string
  period: string
  role: string
  featured: boolean
  demo?: DemoKey
  problem: string
  constraints: string[]
  approach: string[]
  diagram?: Diagram
  decisions: Decision[]
  outcomes: Metric[]
  stack: { group: string; items: string[] }[]
  links?: { label: string; href: string }[]
}

export type Role = {
  company: string
  client?: string
  title: string
  location: string
  period: string
  current?: boolean
  highlights: string[]
  stack: string[]
  caseStudies: string[]
}

export type CurrentProject = {
  title: string
  caseStudy?: string
  status: string
  summary: string
  links: { label: string; href: string }[]
}

export const profile = {
  name: 'Akash Agrawal',
  headline: 'Software Engineer',
  subhead: 'I build software for publishers at NewsGenie. My favorite problems start with a task someone spends hours repeating. At Arizona State University, I built a video pipeline that cut 40 hours of research analysis to two.',
  bio: 'Akash Agrawal is a software engineer in Tempe, Arizona. Explore his work in backend engineering, applied AI and machine learning with Python and AWS.',
  location: 'Tempe, Arizona · Open to relocation',
  email: 'agrawalakash021@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/akashagrawal021',
    github: 'https://github.com/sky021',
    resume: '/Akash_Agrawal.pdf',
  },
}

export const regalia = {
  title: 'Regalia Pass On',
  status: 'Live product',
  caseStudy: 'regalia-pass-on',
  summary: 'Graduation gowns are expensive, and most students wear them once. I built and launched a marketplace where ASU students and alumni can buy, sell, or exchange regalia.',
  problem: 'Each graduating class needs caps and gowns that the previous class may still have. The challenge is finding the right degree, size, and campus in time for graduation.',
  links: [{ label: 'Visit live product', href: 'https://regaliapasson.com/' }],
}

export const currentProjects: CurrentProject[] = [
  regalia,
  {
    title: 'ReFocus.AI',
    status: 'Hackathon prototype',
    summary: 'What helps when you lose focus? At InnovationHacks, I worked on a prototype that pairs a task timer with short reminders about your goal.',
    links: [
      { label: 'View source code', href: 'https://github.com/sky021/FocusWhisper' },
      { label: 'View on Devpost', href: 'https://devpost.com/software/refocus-ai' },
    ],
  },
]

const impact = {
  courses: { value: '1,000+', label: 'Hours saved annually', detail: 'Automated creation of 34 AI-adoption courses' },
  migrations: { value: '300+', label: 'Engineering hours saved per migration', detail: '75 configuration tasks automated at Citi' },
  records: { value: '10M', label: 'Records consolidated across 11 countries', detail: '2.5M unique customer profiles' },
}

const news = {
  company: 'NewsGenie, Inc.',
  title: profile.headline,
  location: 'Mesa, AZ',
  period: 'February 2026 – Present',
  current: true,
  highlights: [
    'I built an AI review platform that helps publishers spot regulatory risks before publication across six countries.',
    'My multi-agent pipeline generated 34 courses on AI adoption, saving 1,000+ hours a year.',
    'I built a way to revoke access while a session is still open. In testing, it blocked 96 of 100 bots in under a second.',
  ],
  stack: ['FastAPI', 'React', 'LangChain', 'MongoDB', 'Neo4j', 'AWS', 'Claude', 'ElevenLabs', 'Datadog'],
  caseStudies: ['legal-risk-detection', 'ai-course-generation', 'content-protection'],
}

const asu = {
  company: 'Arizona State University',
  title: 'Graduate Research Assistant',
  location: 'Tempe, AZ',
  period: 'August 2024 – July 2025',
  highlights: [
    'I helped civil engineers assess bridge safety by detecting 3,500+ soil particles per video frame at 0.82 mAP and tracking their movement under vehicle loads.',
    'An AWS Lambda pipeline I built cut video analysis from 40 hours to two.',
  ],
  stack: ['OpenCV', 'YOLOv8', 'FairMOT', 'AWS Lambda', 'S3', 'Docker', 'CloudWatch'],
  caseStudies: ['particle-tracking'],
}

const citi = {
  company: 'LTIMindtree',
  client: 'Citi',
  title: profile.headline,
  location: 'Remote',
  period: 'January 2023 – November 2023',
  highlights: [
    'I built middleware that automated 75 financial configuration tasks, saving 300+ engineering hours per migration cycle.',
    'Optimizing PL/SQL queries and integrating REST APIs improved financial data processing speed by 35%.',
    'I restricted access to sensitive data using single sign-on and role-based permissions and enabled audit trails.',
  ],
  stack: ['Spring Boot', 'Angular', 'Oracle PL/SQL', 'SSO', 'RBAC', 'Jenkins', 'Docker', 'Kubernetes'],
  caseStudies: ['financial-middleware'],
}

const avery = {
  company: 'LTIMindtree',
  client: 'Avery Dennison',
  title: profile.headline,
  location: 'Remote',
  period: 'August 2021 – December 2022',
  highlights: [
    'I consolidated 10M customer records from 11 countries into 2.5M unique profiles so teams could identify the same customer across systems.',
    'Automating customer data enrichment with Python and SQL cut processing time by 30%.',
  ],
  stack: ['Informatica ETL', 'Oracle Fusion CDM', 'Oracle CRM/CX', 'Python', 'SQL'],
  caseStudies: ['master-data-pipeline'],
}

export const roles: Role[] = [news, asu, citi, avery]

export const education = [
  {
    degree: 'M.S. Computer Science',
    school: asu.company,
    location: 'Tempe, Arizona',
    period: 'December 2025',
    courses: ['Statistical Machine Learning', 'Cloud Computing', 'Data Processing at Scale', 'Semantic Web Mining'],
  },
  {
    degree: 'B.E. Computer Science',
    school: 'Nagpur University',
    location: 'India',
    period: 'July 2021',
    courses: [],
  },
]

export const skillGroups = [
  {
    group: 'Languages & frameworks',
    items: ['Python', 'Java', 'C', 'TypeScript', 'SQL', 'FastAPI', 'Spring Boot', 'Express', 'React', 'LangChain', 'PyTorch'],
  },
  {
    group: 'Databases & cloud',
    items: ['PostgreSQL', 'Oracle', 'MongoDB', 'Neo4j (graph database)', 'ChromaDB', 'Redis', 'AWS Lambda', 'S3', 'CloudWatch'],
  },
  {
    group: 'Engineering tools',
    items: ['Git', 'GitHub', 'GitHub Actions (CI/CD)', 'Docker', 'Datadog', 'Claude Code', 'Codex', 'Cursor'],
  },
]

export const credentials = [
  { title: 'ICPC 2019', detail: 'Ranked 239th internationally among 10,000 teams.' },
  { title: 'Super Crew Award', detail: 'Recognized by LTIMindtree for technical excellence and collaboration.' },
]

function employment(role: Role) {
  return {
    context: role.client ? `${role.company} · ${role.client}` : role.company,
    period: role.period,
    role: role.title,
  }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: regalia.caseStudy,
    title: regalia.title,
    tagline: regalia.summary,
    context: 'Independent product',
    period: 'Fall 2026',
    role: 'Product owner and engineer',
    featured: false,
    problem: regalia.problem,
    constraints: ['Anyone can browse. Listing or requesting an item requires an ASU email.', 'Students arrange pickup and any payment in person.'],
    approach: [
      'I built the marketplace around a handoff. A student filters listings, signs in with a six-digit code sent to their ASU email, and requests an item. The lister receives contact details so the two can arrange pickup.',
      'I used Supabase with PostgreSQL for listings and requests. Row-level security limits who can read request details, and the server checks who is signed in before accepting a request.',
      'GitHub Actions runs automated checks, including Playwright browser tests for sign-in and listings.',
    ],
    decisions: [
      {
        title: 'What if a buyer taps twice?',
        choice: 'Serialize requests from the same buyer with a PostgreSQL advisory lock.',
        rationale: 'The second transaction waits for the first to finish. It can then find the pending request and return it. A unique index also enforces one pending request per buyer and listing.',
        tradeoff: 'Two requests from one buyer can briefly wait on each other, even for different listings.',
      },
      {
        title: 'What if the email fails?',
        choice: 'Save the request first and track email delivery separately.',
        rationale: 'The buyer can see a pending notification and retry from the dashboard. I reuse the request ID as the Resend idempotency key so a retry identifies the same email.',
        tradeoff: 'The dashboard has to distinguish a saved request from a delivered notification. The buyer may need to retry before the lister hears from them.',
      },
    ],
    outcomes: [],
    stack: [
      { group: 'Application', items: ['TanStack Start', 'React', 'TypeScript'] },
      { group: 'Data and email', items: ['Supabase', 'PostgreSQL', 'Resend'] },
      { group: 'Testing', items: ['GitHub Actions', 'Playwright'] },
    ],
    links: regalia.links,
  },
  {
    slug: 'nl2sql-agent',
    title: 'NL2SQL AI Agent',
    tagline: 'Functional consultants waited days for an analyst to answer client questions. I helped them query a database in plain English and get an answer in under an hour.',
    context: 'Engineering project',
    period: 'Summer 2025',
    role: 'SQL generation and evaluation',
    featured: true,
    demo: 'nl2sql',
    problem: 'A consultant might know exactly what a client means by “top customers” without knowing which tables hold order totals or how to join them.',
    constraints: ['Find the right tables from a business question.', 'Stop after three attempts, including the first query.'],
    approach: [
      'A Streamlit form sends a question to FastAPI. The application searches ChromaDB for similar descriptions of database tables. It uses those matches to choose a schema and fetch column information for the model.',
      'The model generates SQL and checks it against the database dialect before execution. SQLAlchemy runs the query against SQLite. The application then interprets the returned rows in the context of the original question.',
      'I used two measures of correctness. Execution accuracy compares results, while exact match compares the generated query with the reference. Different SQL can return the same rows, so the two scores answer different questions.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'An execution error or empty result can trigger a repair, with up to three execution attempts in total.',
      nodes: [
        { id: 'q', label: 'Question', sublabel: 'natural language', col: 0, row: 1, kind: 'client' },
        { id: 'emb', label: 'Embedder', sublabel: 'Hugging Face', col: 1, row: 0, kind: 'model' },
        { id: 'chroma', label: 'ChromaDB', sublabel: 'schema chunks', col: 2, row: 0, kind: 'store' },
        { id: 'gen', label: 'LangChain', sublabel: 'generate + repair', col: 2, row: 1, kind: 'compute' },
        { id: 'val', label: 'Validator', sublabel: 'SQL check', col: 3, row: 1, kind: 'security' },
        { id: 'db', label: 'SQLite', sublabel: 'execution', col: 4, row: 1, kind: 'store' },
        { id: 'fix', label: 'Correction', sublabel: 'error or empty', col: 3, row: 2, kind: 'compute' },
        { id: 'ans', label: 'Answer', sublabel: 'interpret rows', col: 4, row: 2, kind: 'client' },
      ],
      edges: [
        { from: 'q', to: 'emb' },
        { from: 'emb', to: 'chroma', label: 'top-k' },
        { from: 'chroma', to: 'gen', label: 'context' },
        { from: 'q', to: 'gen' },
        { from: 'gen', to: 'val' },
        { from: 'val', to: 'db', label: 'valid' },
        { from: 'db', to: 'fix', async: true },
        { from: 'fix', to: 'gen', label: 'retry', async: true },
        { from: 'db', to: 'ans' },
      ],
    },
    decisions: [
      {
        title: 'How much schema should the model see?',
        choice: 'Retrieve the most relevant table descriptions first.',
        rationale: 'A smaller prompt helps the model focus on the columns that matter to the question.',
        tradeoff: 'A missing table can make a correct join impossible. Even a query that runs successfully can answer the wrong question.',
      },
      {
        title: 'When should the agent try again?',
        choice: 'Handle database errors and empty results separately.',
        rationale: 'A database error can point to a misspelled column. An empty result calls for a check of the filters against the original question.',
        tradeoff: 'An empty result can be correct. The attempt limit bounds the time spent revising a query, but a human still needs to judge whether the answer makes sense.',
      },
    ],
    outcomes: [
      { value: '3 days to under 1 hour', label: 'Client query resolution' },
      { value: '90%', label: 'SQL execution accuracy' },
      { value: '78.2%', label: 'Exact match accuracy' },
    ],
    stack: [
      { group: 'Interface and API', items: ['Streamlit', 'FastAPI'] },
      { group: 'Generation and retrieval', items: ['LangChain', 'ReAct', 'Hugging Face', 'ChromaDB'] },
      { group: 'Execution', items: ['SQLite', 'SQLAlchemy'] },
    ],
    links: [{ label: 'View source code', href: 'https://github.com/Omkarthipparthi/NL2SQL' }],
  },
  {
    ...employment(news),
    slug: 'content-protection',
    title: 'Real-Time Content Protection',
    tagline: 'A publisher may need to stop access after a reader or bot has opened an article. I built a service that can revoke access mid-session.',
    featured: true,
    demo: 'revocation',
    problem: 'A sign-in check tells a publisher who had permission when a session started. What happens if permission changes while that session is still open?',
    constraints: ['Keep access available to authorized readers.', 'Enforce changes during an active session.'],
    approach: [
      'I built controls for publishers to revoke unauthorized access to content. The figure above comes from a test with 100 bots.',
      'The browser example uses an encrypted article and separate permissions for a reader and a bot. The diagram and design choices illustrate the access model without exposing the production implementation.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'In this model, the bot check sits in front of key unwrapping, so refused requests never see plaintext.',
      nodes: [
        { id: 'reader', label: 'Reader', sublabel: 'browser', col: 0, row: 0, kind: 'client' },
        { id: 'bot', label: 'Bot client', sublabel: 'scraper', col: 0, row: 2, kind: 'client' },
        { id: 'api', label: 'FastAPI', sublabel: 'access gateway', col: 1, row: 1, kind: 'gateway' },
        { id: 'clf', label: 'Classifier', sublabel: 'request check', col: 2, row: 2, kind: 'model' },
        { id: 'redis', label: 'Redis', sublabel: 'grant state', col: 2, row: 0, kind: 'store' },
        { id: 'kms', label: 'AWS KMS', sublabel: 'key unwrap', col: 3, row: 1, kind: 'security' },
        { id: 'mongo', label: 'MongoDB', sublabel: 'ciphertext', col: 4, row: 1, kind: 'store' },
      ],
      edges: [
        { from: 'reader', to: 'api' },
        { from: 'bot', to: 'api' },
        { from: 'api', to: 'clf', label: 'score' },
        { from: 'api', to: 'redis', label: 'grant?' },
        { from: 'redis', to: 'kms', label: 'if allowed' },
        { from: 'kms', to: 'mongo', label: 'unwrap key' },
        { from: 'clf', to: 'redis', label: 'revoke', async: true },
      ],
    },
    decisions: [
      {
        title: 'Where does revocation take effect?',
        choice: 'Check permission before allowing the next decryption.',
        rationale: 'The demo can deny the bot access to the key while the reader continues to read the same article.',
        tradeoff: 'The check adds work to each read and cannot recover plaintext a client already received.',
      },
    ],
    outcomes: [{ value: '96 of 100', label: 'Test bots blocked in under a second' }],
    stack: [{ group: 'Browser demo', items: ['Web Crypto', 'AES-GCM'] }],
  },
  {
    ...employment(news),
    slug: 'legal-risk-detection',
    title: 'Regulatory Risk Review',
    tagline: 'Publishers need time to address regulatory concerns before an article goes live. I built an AI review platform that flags language for editors to check.',
    featured: false,
    problem: 'When a publisher works across countries, the same wording can raise different concerns in each market.',
    approach: ['The platform flags risky phrases and suggests alternative wording while the article is still a draft. That gives the editor a specific passage to review and a possible revision to evaluate in context.'],
    constraints: [],
    decisions: [],
    outcomes: [{ value: '6', label: 'Countries covered by pre-publication review' }],
    stack: [],
  },
  {
    ...employment(news),
    slug: 'ai-course-generation',
    title: 'Automated AI Course Generation',
    tagline: 'Producing AI-adoption courses meant repeating the same production work for each topic. I automated that process for 34 courses.',
    featured: false,
    problem: 'Each course needed written material and narration. Repeating those steps across the series took time away from other publishing work.',
    approach: ['I built a multi-agent pipeline using LangChain, Claude, and ElevenLabs to generate course material and narration. Automating those repeated steps saved the team more than 1,000 hours annually.'],
    constraints: [],
    decisions: [],
    outcomes: [impact.courses],
    stack: [{ group: 'Course generation', items: ['LangChain', 'Claude', 'ElevenLabs'] }],
  },
  {
    slug: 'lambdalens',
    title: 'LambdaLens',
    tagline: 'Adjacent video frames often show the same face. I built an event-driven pipeline that samples uploaded videos before running facial recognition.',
    context: 'Engineering project',
    period: 'Fall 2024',
    role: 'Video processing and inference',
    featured: true,
    demo: 'lambdalens',
    problem: 'Running a recognition model on every frame repeats work whenever a person stays in view. Sampling can reduce that work, but someone who appears briefly can disappear between samples.',
    constraints: ['Start processing when a video arrives.', 'Keep video decoding separate from face matching.'],
    approach: [
      'An S3 upload triggers an AWS Lambda function. FFmpeg extracts frames at ten-second intervals and writes the still images to S3. A Docker image packages the video processing dependencies.',
      'The recognition function reads each sampled image with OpenCV. MTCNN locates the face, then a PyTorch FaceNet model encodes it as a vector. The function compares that vector with stored examples and writes the result to S3.',
    ],
    diagram: {
      cols: 5,
      rows: 1,
      caption: 'S3 events connect the video and image processing stages. Only sampled images reach the recognition model.',
      nodes: [
        { id: 'in', label: 'S3 upload', sublabel: 'video', col: 0, row: 0, kind: 'store' },
        { id: 'ff', label: 'Lambda', sublabel: 'FFmpeg sampling', col: 1, row: 0, kind: 'compute' },
        { id: 'frames', label: 'S3 frames', sublabel: 'still images', col: 2, row: 0, kind: 'store' },
        { id: 'rec', label: 'Lambda', sublabel: 'MTCNN + FaceNet', col: 3, row: 0, kind: 'model' },
        { id: 'out', label: 'S3 results', sublabel: 'face matches', col: 4, row: 0, kind: 'store' },
      ],
      edges: [
        { from: 'in', to: 'ff', async: true },
        { from: 'ff', to: 'frames' },
        { from: 'frames', to: 'rec', async: true },
        { from: 'rec', to: 'out' },
      ],
    },
    decisions: [
      {
        title: 'How often should a frame reach the model?',
        choice: 'Sample at a fixed interval before inference.',
        rationale: 'FFmpeg can select frames without running the face model to decide which ones to keep.',
        tradeoff: 'The right interval depends on how long faces stay visible. The reduction in frame count depends on the comparison rate and does not predict total processing time.',
      },
    ],
    outcomes: [{ value: '≈90%', label: 'Fewer frames processed for facial recognition' }],
    stack: [
      { group: 'Video and recognition', items: ['Python', 'FFmpeg', 'OpenCV', 'PyTorch', 'FaceNet'] },
      { group: 'Infrastructure', items: ['AWS Lambda', 'S3', 'Docker'] },
    ],
    links: [{ label: 'View source code', href: 'https://github.com/sky021/LambdaLens' }],
  },
  {
    ...employment(asu),
    slug: 'particle-tracking',
    title: 'Soil Particle Tracking Pipeline',
    tagline: 'How does soil move under the weight of a vehicle? I turned experimental video into particle tracks that civil engineers could use to study bridge safety.',
    featured: true,
    demo: 'tracking',
    problem: 'A video shows the soil shifting, but engineers need to know how far individual particles moved. Following thousands of nearly identical particles by hand took 40 hours per analysis.',
    constraints: ['Keep a consistent identity across frames.', 'Account for particles that briefly disappear behind others.'],
    approach: [
      'I built a serverless video pipeline on AWS Lambda and S3. OpenCV handles the frames, YOLOv8 finds particles, and FairMOT helps associate detections across frames.',
      'Following the same particle over time gives researchers a sequence of positions. Comparing those positions shows its displacement under load. The 0.82 mAP score measures detection quality, separate from how well the tracker maintains identity.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'AWS Lambda processes video from S3 to turn detections into a history of particle movement.',
      nodes: [
        { id: 'vid', label: 'Video', sublabel: 'experiment capture', col: 0, row: 1, kind: 'client' },
        { id: 's3', label: 'S3', sublabel: 'segments', col: 1, row: 1, kind: 'store' },
        { id: 'yolo', label: 'YOLOv8', sublabel: 'detection', col: 2, row: 0, kind: 'model' },
        { id: 'fair', label: 'FairMOT', sublabel: 're-identification', col: 2, row: 2, kind: 'model' },
        { id: 'assoc', label: 'Association', sublabel: 'track continuity', col: 3, row: 1, kind: 'compute' },
        { id: 'out', label: 'Displacement', sublabel: 'research output', col: 4, row: 1, kind: 'store' },
      ],
      edges: [
        { from: 'vid', to: 's3' },
        { from: 's3', to: 'yolo', async: true },
        { from: 's3', to: 'fair', async: true },
        { from: 'yolo', to: 'assoc', label: 'boxes' },
        { from: 'fair', to: 'assoc', label: 'embeddings' },
        { from: 'assoc', to: 'out' },
      ],
    },
    decisions: [
      {
        title: 'What happens when particles overlap?',
        choice: 'Combine detection with re-identification.',
        rationale: 'If a particle reappears after a brief gap, the tracker can associate it with an existing track instead of counting it twice.',
        tradeoff: 'A mistaken match joins two different paths. The simulation makes this failure mode visible by briefly hiding particles.',
      },
    ],
    outcomes: [
      { value: '40 hours to 2', label: 'Video analysis time' },
      { value: '3,500+', label: 'Soil particles detected per frame' },
      { value: '0.82', label: 'Detection mAP' },
    ],
    stack: [{ group: 'Research pipeline', items: asu.stack }],
  },
  {
    ...employment(citi),
    slug: 'financial-middleware',
    title: 'Financial Systems Automation',
    tagline: 'Every migration meant repeating dozens of configuration tasks. I built middleware that automated those steps while keeping financial data access traceable.',
    featured: false,
    problem: 'Each manual change took engineering time and gave teams another setting to check. The work repeated with every migration cycle.',
    constraints: ['Restrict access by role.', 'Keep a record of changes for audits.'],
    approach: [
      'I used Spring Boot and Angular to automate financial configuration work. Single sign-on identifies the operator, role-based permissions limit the actions available, and audit trails make changes traceable.',
      'I also optimized Oracle PL/SQL queries and integrated REST APIs to speed up financial data processing.',
    ],
    diagram: {
      cols: 3,
      rows: 3,
      caption: 'Conceptual workflow for authorizing, applying, and tracing a configuration change.',
      nodes: [
        { id: 'ui', label: 'Angular', sublabel: 'operator console', col: 0, row: 1, kind: 'client' },
        { id: 'sso', label: 'SSO + RBAC', sublabel: 'identity', col: 1, row: 0, kind: 'security' },
        { id: 'mw', label: 'Spring Boot', sublabel: 'middleware', col: 1, row: 1, kind: 'gateway' },
        { id: 'ora', label: 'Oracle', sublabel: 'PL/SQL', col: 2, row: 1, kind: 'store' },
        { id: 'audit', label: 'Audit log', sublabel: 'attribution', col: 2, row: 2, kind: 'security' },
        { id: 'ci', label: 'Jenkins', sublabel: 'CI/CD gates', col: 0, row: 2, kind: 'compute' },
      ],
      edges: [
        { from: 'ui', to: 'mw' },
        { from: 'sso', to: 'mw', label: 'verify' },
        { from: 'mw', to: 'ora' },
        { from: 'mw', to: 'audit', async: true },
        { from: 'ci', to: 'mw', label: 'build' },
      ],
    },
    decisions: [
      {
        title: 'How do you keep automated changes accountable?',
        choice: 'Apply permissions and audit logging to the automated workflow.',
        rationale: 'An engineer reviewing a change needs to know who was authorized to make it and what happened.',
        tradeoff: 'Permission rules and audit records need to stay in sync as the set of automated tasks changes.',
      },
    ],
    outcomes: [impact.migrations, { value: '35%', label: 'Faster financial data processing' }],
    stack: [{ group: 'Financial systems', items: citi.stack }],
  },
  {
    ...employment(avery),
    slug: 'master-data-pipeline',
    title: 'Enterprise Master Data Pipeline',
    tagline: 'Different regional systems could describe the same customer in several ways. I built a pipeline to give teams across 11 countries a consistent customer view.',
    featured: false,
    problem: 'When one customer appears under several records, teams can miss part of the relationship or count the same customer twice.',
    constraints: ['Reconcile different source formats.', 'Avoid merging distinct customers who share similar details.'],
    approach: [
      'I used Informatica ETL to bring regional records together and standardize fields for matching. Validation and deduplication helped consolidate records into unique profiles in Oracle Fusion CDM for use in Oracle CRM/CX.',
      'I automated enrichment with Python and SQL so customer data could be completed consistently during processing.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'Regional records are standardized, enriched and matched before the profiles reach CRM users.',
      nodes: [
        { id: 'src', label: 'Regional systems', sublabel: '10M records', col: 0, row: 1, kind: 'store' },
        { id: 'etl', label: 'Informatica', sublabel: 'ETL', col: 1, row: 1, kind: 'compute' },
        { id: 'enr', label: 'Enrichment', sublabel: 'Python + SQL', col: 2, row: 0, kind: 'compute' },
        { id: 'dedup', label: 'Dedup', sublabel: 'match rules', col: 2, row: 2, kind: 'compute' },
        { id: 'gold', label: 'Fusion CDM', sublabel: '2.5M profiles', col: 3, row: 1, kind: 'store' },
        { id: 'crm', label: 'Oracle CRM/CX', sublabel: 'downstream', col: 4, row: 1, kind: 'client' },
      ],
      edges: [
        { from: 'src', to: 'etl' },
        { from: 'etl', to: 'enr' },
        { from: 'etl', to: 'dedup' },
        { from: 'enr', to: 'gold' },
        { from: 'dedup', to: 'gold' },
        { from: 'gold', to: 'crm', label: 'publish' },
      ],
    },
    decisions: [
      {
        title: 'When should two records become one?',
        choice: 'Use conservative matching rules and automated validation.',
        rationale: 'A false match can silently combine two customer histories and carry the error into downstream systems.',
        tradeoff: 'Stricter rules can leave duplicates that need further review.',
      },
    ],
    outcomes: [impact.records, { value: '30%', label: 'Less data processing time' }],
    stack: [{ group: 'Customer data', items: avery.stack }],
  },
]

export const impactMetrics = [
  { ...impact.courses, slug: 'ai-course-generation' },
  { ...impact.migrations, slug: 'financial-middleware' },
  { ...impact.records, slug: 'master-data-pipeline' },
]

// Products already link to their case studies above the engineering grid.
export const engineeringStudies = caseStudies.filter(
  (study) => !currentProjects.some((project) => project.caseStudy === study.slug)
)

export const featuredCaseStudies = engineeringStudies.filter((study) => study.featured)

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export const navItems = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]
