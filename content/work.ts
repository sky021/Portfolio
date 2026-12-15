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
  /** Shown on the demo frame when the demo is illustrative rather than live. */
  demoNote?: string
  problem: string
  constraints: string[]
  approach: string[]
  roadmap?: string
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
  start: string
  current?: boolean
  summary: string
  highlights: string[]
  stack: string[]
  caseStudy?: string
}

export type CurrentProject = {
  title: string
  caseStudy?: string
  status: string
  summary: string
  problem: string
  links: { label: string; href: string }[]
}

export const profile = {
  name: 'Akash Agrawal',
  headline: 'Software Engineer | AI, Backend & Cloud',
  subhead:
    'I build software that solves real customer problems. My experience spans production AI applications, backend services, and cloud infrastructure, from automating complex workflows to processing millions of records and building products from the ground up.',
  bio: 'Akash Agrawal is a software engineer at NewsGenie with experience in applied AI, backend engineering, cloud infrastructure, and product development.',
  location: 'Tempe, AZ | Open to relocation',
  email: 'agrawalakash021@gmail.com',
  phone: '+1 (480) 589-7445',
  links: {
    linkedin: 'https://linkedin.com/in/akashagrawal021',
    github: 'https://github.com/sky021',
    resume: '/Akash_Agrawal.pdf',
  },
  proof: [
    { value: '1,000+', label: 'hours saved annually through AI-powered course generation' },
    { value: '10M', label: 'customer records processed and consolidated' },
    { value: '95%', label: 'reduction in research analysis time' },
  ] satisfies Metric[],
}

export const regalia = {
  title: 'Regalia Pass On',
  status: 'Live product',
  caseStudy: 'regalia-pass-on',
  summary:
    'Built and launched an online marketplace connecting graduating students who no longer need their academic regalia with students preparing for graduation.',
  problem:
    'Graduation attire is expensive and often worn only once, while incoming graduates face the same expense every year.',
  links: [{ label: 'Visit Live Product', href: 'https://regaliapasson.com/' }],
}

export const currentProjects: CurrentProject[] = [
  regalia,
  {
    title: 'ReFocus.AI',
    status: 'Hackathon prototype',
    summary:
      'A productivity app that uses psychology-informed, real-time nudges to help people recover from distraction.',
    problem:
      'Most productivity tools block distractions without helping people understand and recover from losing focus.',
    links: [
      { label: 'View source', href: 'https://github.com/sky021/FocusWhisper' },
      { label: 'View hackathon project', href: 'https://devpost.com/software/refocus-ai' },
    ],
  },
]

export const impactMetrics: Metric[] = [
  { value: '95%', label: 'Less research analysis time', detail: '40 hours to 2 hours per cycle' },
  { value: '1,000+', label: 'Hours saved annually', detail: '34 AI-adoption courses generated' },
  { value: '10M', label: 'Records consolidated', detail: '2.5M unique customer profiles' },
  { value: '50%', label: 'Lower cloud costs', detail: 'LambdaLens' },
  { value: '96 of 100', label: 'Test bots blocked', detail: 'In under 1 second' },
  { value: '3,500+', label: 'Soil particles tracked', detail: '0.82 mAP' },
]

export const roles: Role[] = [
  {
    company: 'NewsGenie, Inc.',
    title: 'Software Engineer',
    location: 'Mesa, AZ',
    period: 'February 2026 – Present',
    start: '2026',
    current: true,
    summary:
      'Building AI-powered products and backend services that help publishers protect digital content, reduce editorial risks, and automate content workflows.',
    highlights: [
      'Enabled pre-publication legal-risk checks across 6 countries by building an AI tool that identifies risky phrases and suggests safer wording.',
      'Saved 1,000+ hours annually by automating the creation of 34 AI-adoption courses using Claude and ElevenLabs.',
      'Built a content protection service that controls how readers and AI agents access publisher content, blocking 96 of 100 test bots in under a second.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Claude', 'ElevenLabs', 'MongoDB Atlas', 'Neo4j', 'Redis', 'AWS KMS', 'RAGAS', 'Datadog', 'CloudWatch'],
    caseStudy: 'content-protection',
  },
  {
    company: 'Arizona State University',
    title: 'AI Engineer',
    location: 'Tempe, AZ',
    period: 'August 2024 – July 2025',
    start: '2024',
    summary:
      'Built computer vision and serverless deep learning systems to help civil engineers analyze soil behavior under vehicle loads and assess bridge safety.',
    highlights: [
      'Enabled engineers to track 3,500+ soil particles at 0.82 mAP using YOLOv8 and FairMOT.',
      'Reduced research analysis time from 40 hours to 2 hours by building a serverless deep learning pipeline on AWS.',
      'Cut environment setup time by 90% and reduced configuration mismatches by standardizing deployments with Docker and Terraform.',
    ],
    stack: ['Python', 'PyTorch', 'FairMOT', 'YOLOv8', 'AWS Lambda', 'S3', 'Docker', 'Terraform', 'CloudWatch'],
    caseStudy: 'particle-tracking',
  },
  {
    company: 'LTIMindtree',
    client: 'Citi',
    title: 'Software Engineer',
    location: 'Remote',
    period: 'January 2023 – November 2023',
    start: '2023',
    summary: 'Worked on financial systems where access to sensitive data needed to be traceable.',
    highlights: [
      'Replaced manual configuration changes across financial systems by building automation middleware.',
      'Improved financial data processing speed by 35% through Oracle PL/SQL optimization and REST API integration.',
      'Secured access to sensitive financial data through single sign-on, role-based access control, and audit logging.',
    ],
    stack: ['Node.js', 'Angular', 'Oracle PL/SQL', 'REST APIs', 'SSO', 'RBAC', 'Jenkins', 'Docker', 'Kubernetes', 'SonarQube'],
    caseStudy: 'financial-middleware',
  },
  {
    company: 'LTIMindtree',
    client: 'Avery Dennison',
    title: 'Software Engineer',
    location: 'Remote',
    period: 'August 2021 – December 2022',
    start: '2021',
    summary: 'Built a master data pipeline to give the business a single view of each customer.',
    highlights: [
      'Consolidated 10M fragmented records into 2.5M unique customer profiles.',
      'Improved legacy data pipeline efficiency by 30% through data enrichment.',
      'Improved data-quality metrics by 4x through automated validation and deduplication.',
    ],
    stack: ['Informatica', 'ETL', 'MDM', 'Python', 'Oracle PL/SQL', 'REST APIs', 'Oracle CRM/CX'],
    caseStudy: 'master-data-pipeline',
  },
]

export const education = [
  {
    degree: 'M.S. Computer Science',
    school: 'Arizona State University',
    location: 'Tempe, AZ',
    period: 'December 2025',
    gpa: '4.0/4.0',
    courses: [
      'Statistical Machine Learning',
      'Cloud Computing',
      'Data Processing at Scale',
      'Software Security',
      'Semantic Web Mining',
    ],
  },
  {
    degree: 'B.S. Computer Science',
    school: 'Nagpur University',
    location: 'India',
    period: 'Jul 2021',
    courses: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Distributed Systems',
      'AI/ML',
    ],
  },
]

export const skillGroups = [
  {
    group: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'C#', 'C/C++', 'Bash'],
  },
  {
    group: 'AI & Machine Learning',
    items: [
      'LangChain',
      'LangGraph',
      'RAG',
      'Multi-LLM orchestration',
      'PyTorch',
      'HuggingFace',
      'OpenCV',
      'YOLOv8',
      'FairMOT',
      'Claude', 'ElevenLabs', 'Prompt engineering', 'Multi-agent orchestration',
    ],
  },
  {
    group: 'Backend & APIs',
    items: ['FastAPI', 'Node.js', 'GraphQL', 'REST APIs', 'Spring Boot', '.NET', 'SSO', 'RBAC'],
  },
  {
    group: 'Frontend Development',
    items: ['React', 'Next.js', 'Angular', 'Streamlit'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS Lambda', 'AWS S3', 'AWS KMS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'CI/CD', 'GitHub', 'Netlify'],
  },
  {
    group: 'Observability & Quality',
    items: ['CloudWatch', 'Datadog', 'SonarQube', 'RAGAS'],
  },
  {
    group: 'Databases & Data Engineering',
    items: [
      'PostgreSQL', 'Supabase', 'MySQL', 'Oracle DB', 'PL/SQL', 'SQLite', 'MongoDB Atlas',
      'Redis', 'ChromaDB', 'pgvector', 'Neo4j', 'Informatica', 'ETL', 'MDM', 'Oracle CRM/CX',
    ],
  },
]

export const credentials = [
  {
    title: 'ICPC 2019 · Rank 239',
    detail: 'International Collegiate Programming Contest.',
    kind: 'award' as const,
  },
  {
    title: 'Super Crew Award at LTIMindtree',
    detail: 'Recognized for technical excellence and cross-team collaboration.',
    kind: 'award' as const,
  },
  {
    title: 'Communities',
    detail: 'SoDA, HackerDevils, and GDSC at ASU; active in open source on GitHub.',
    kind: 'community' as const,
  },
  {
    title: 'InnovationHacks 2025 participant',
    detail:
      'Built ReFocus.AI, a hackathon prototype for recovering focus.',
    kind: 'community' as const,
    href: 'https://devpost.com/software/refocus-ai',
    linkLabel: 'View project on Devpost',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    slug: regalia.caseStudy,
    title: regalia.title,
    tagline: regalia.summary,
    context: 'Independent product',
    period: regalia.status,
    role: 'Product owner and engineer',
    featured: false,
    problem: regalia.problem,
    constraints: [
      'Students need attire in time for a specific ceremony.',
      'A set of regalia is only useful to another graduate if it matches their requirements.',
    ],
    approach: [
      'I took Regalia Pass On from the initial idea through launch. The marketplace brings together two groups whose needs overlap for a short time. One class has finished using its regalia just as another starts looking for it.',
      'I used PostgreSQL with Supabase for the data layer and deployed the site on Netlify.',
    ],
    decisions: [
      {
        title: 'Use managed services for the first release',
        choice: 'Supabase for PostgreSQL and Netlify for deployment.',
        rationale: 'This kept database administration and deployment work small enough for me to focus on connecting students.',
        tradeoff: 'A managed setup means working within each provider’s limits and checking two services when diagnosing a problem.',
      },
    ],
    roadmap: 'Next, I would ask students how they check whether regalia fits their ceremony requirements and how they arrange a handoff. Their answers would guide whether to prioritize clearer matching or easier pickup coordination.',
    outcomes: [{ value: 'Live', label: 'Marketplace launched' }],
    stack: [
      { group: 'Data', items: ['PostgreSQL', 'Supabase'] },
      { group: 'Deployment', items: ['Netlify'] },
    ],
    links: regalia.links,
  },
  {
    slug: 'nl2sql-agent',
    title: 'NL2SQL AI Agent',
    tagline: 'Enabled users to query relational databases in plain English using a self-correcting AI agent with schema retrieval, validation, and bounded retries.',
    context: 'Personal project',
    period: 'Summer 2025',
    role: 'Design, implementation, evaluation',
    featured: true,
    demo: 'nl2sql',
    demoNote:
      'This demo runs real SQL through a TypeScript query engine against an in-browser dataset. Results are computed live. Retrieval scores, model reasoning, and the repair sequence are curated demonstrations based on the project architecture and reported resume metrics; no language model runs in this page.',
    problem:
      'Business stakeholders needed answers that lived in a relational database but could not write SQL, so every question became a ticket for an analyst. Turnaround averaged three days, and the backlog meant simple questions never got asked at all.',
    constraints: [
      'Answers had to be trustworthy because a confidently wrong number is worse than no answer.',
      'The schema was large enough that pasting it into every prompt was neither affordable nor accurate.',
      'No fine-tuning budget, so accuracy had to come from retrieval and prompt design.',
      'Failures needed to be recoverable without a human in the loop.',
    ],
    approach: [
      'Schema metadata is chunked per table and embedded into ChromaDB, so each question retrieves only the handful of tables it actually needs instead of the entire catalog. This keeps the prompt small and cuts the model\'s opportunity to invent columns.',
      'Generation runs inside a LangGraph state machine rather than a single call. The graph generates SQL, validates it against the retrieved schema, executes it, and inspects the result. Any failure routes back to a repair node with the error message attached as context.',
      'The repair loop is bounded at three attempts. Each retry sees the previous SQL and the exact database error, which is usually enough to fix a bad column reference or a broken join on the second pass.',
      'Quality was measured rather than assumed. RAGAS evaluation over a labelled question set produced 0.71 retrieval precision and confirmed a 60% drop in hallucinated fields after the schema-retrieval and prompting changes.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'Reflection loop: validation failures route back to repair rather than to the user.',
      nodes: [
        { id: 'q', label: 'Question', sublabel: 'natural language', col: 0, row: 1, kind: 'client' },
        { id: 'emb', label: 'Embedder', sublabel: 'HuggingFace', col: 1, row: 0, kind: 'model' },
        { id: 'chroma', label: 'ChromaDB', sublabel: 'schema chunks', col: 2, row: 0, kind: 'store' },
        { id: 'gen', label: 'LangGraph', sublabel: 'generate + repair', col: 2, row: 1, kind: 'compute' },
        { id: 'val', label: 'Validator', sublabel: 'schema check', col: 3, row: 1, kind: 'security' },
        { id: 'db', label: 'PostgreSQL', sublabel: 'execution', col: 4, row: 1, kind: 'store' },
        { id: 'ans', label: 'Answer', sublabel: 'rows + SQL shown', col: 4, row: 2, kind: 'client' },
      ],
      edges: [
        { from: 'q', to: 'emb' },
        { from: 'emb', to: 'chroma', label: 'top-k' },
        { from: 'chroma', to: 'gen', label: 'context' },
        { from: 'q', to: 'gen' },
        { from: 'gen', to: 'val' },
        { from: 'val', to: 'db', label: 'valid' },
        { from: 'val', to: 'gen', label: 'retry (max 3)', async: true },
        { from: 'db', to: 'ans' },
      ],
    },
    decisions: [
      {
        title: 'Retrieve the schema instead of pasting it',
        choice: 'Embed per-table schema chunks in ChromaDB and retrieve top-k per question.',
        rationale:
          'A full schema dump inflated token cost and gave the model far more surface area to hallucinate against. Narrow context measurably improved correctness.',
        tradeoff:
          'Retrieval can miss a table that a question genuinely needs, which turns a hallucination problem into a recall problem. Measuring retrieval precision separately is what made this tractable.',
      },
      {
        title: 'A state graph rather than a single prompt',
        choice: 'LangGraph nodes for generate, validate, execute, and repair.',
        rationale:
          'Text-to-SQL fails in predictable ways, including bad column names and invalid joins. Those failures are recoverable if the error is fed back, and a graph makes that routing explicit and inspectable.',
        tradeoff:
          'Latency rises on any question that needs repair, and the graph is more code to maintain than a single call would be.',
      },
      {
        title: 'Cap the retry loop at three',
        choice: 'Bounded retries with the error message carried into each attempt.',
        rationale:
          'Nearly all recoverable failures resolved by the second attempt. An unbounded loop mostly burns tokens on questions that were never answerable.',
        tradeoff:
          'Genuinely hard questions fail rather than eventually succeeding, so the agent has to say so honestly instead of guessing.',
      },
      {
        title: 'Evaluate with RAGAS before tuning prompts',
        choice: 'Measure retrieval precision and hallucination rate on a labelled set.',
        rationale:
          'Without a baseline, prompt changes are guesswork. Numbers made it clear that retrieval, not phrasing, was the dominant error source.',
        tradeoff:
          'Building and labelling the evaluation set took real time up front before any accuracy gain appeared.',
      },
    ],
    outcomes: [
      { value: '3 days to under 1 hour', label: 'Query turnaround' },
      { value: '0.71', label: 'Retrieval precision', detail: 'RAGAS evaluation' },
      { value: '60%', label: 'Fewer hallucinations' },
      { value: '3', label: 'Bounded repair attempts' },
    ],
    stack: [
      { group: 'Agent', items: ['LangGraph', 'LangChain', 'HuggingFace', 'RAG'] },
      { group: 'Data', items: ['ChromaDB', 'PostgreSQL', 'SQLite'] },
      { group: 'Evaluation', items: ['RAGAS', 'Prompt engineering'] },
    ],
  },
  {
    slug: 'content-protection',
    title: 'Real-Time Content Protection',
    tagline: 'Built a service that helps publishers control how readers and AI agents access digital content.',
    context: 'NewsGenie, Inc.',
    period: 'February 2026 – Present',
    role: 'Software Engineer',
    featured: true,
    demo: 'revocation',
    demoNote:
      'Abstracted representation. This demo illustrates the access-control and key-revocation model only. It contains no proprietary code, customer data, or production configuration.',
    problem:
      'Publishers need to decide who can read their work as both human readers and AI agents request content.',
    constraints: [
      'Distinguish authorized access from automated requests that should be blocked.',
      'Keep access checks fast for readers.',
    ],
    approach: [
      'I built a service that applies access controls to requests for publisher content. In a test with 100 bots, the service blocked 96 in under a second.',
      'The diagram and trade-offs below describe an illustrative model. In the browser demo, revoking a grant prevents the next request from unwrapping a key. A reader who still has permission can continue reading.',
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
        title: 'Envelope encryption over direct encryption',
        choice: 'Per-article data keys wrapped by a KMS master key.',
        rationale:
          'Revocation becomes a key-access decision instead of a bulk re-encryption job, so it is fast and cheap no matter how large the article corpus is.',
        tradeoff:
          'Every read depends on KMS availability and adds an unwrap call to the hot path, which has to be budgeted for and cached carefully.',
      },
      {
        title: 'Redis as the authorization source of truth',
        choice: 'Centralized grant state read by every service.',
        rationale:
          'Reading a shared grant reduces the risk that a service acts on a stale local decision.',
        tradeoff:
          'Introduces a shared runtime dependency on the request path; it needs its own redundancy story or it becomes the outage.',
      },
      {
        title: 'Classify before decrypting, not after',
        choice: 'Bot scoring runs ahead of key unwrapping.',
        rationale:
          'Once plaintext exists, protection has already failed. Ordering the check first means a refused request never materializes readable content.',
        tradeoff:
          'A false positive blocks a real reader outright, so classifier precision matters more than recall in this position.',
      },
    ],
    outcomes: [
      { value: '96 of 100', label: 'Test bots blocked in under 1 second' },
    ],
    stack: [
      { group: 'Illustrative model', items: ['FastAPI', 'MongoDB', 'Redis', 'AWS KMS'] },
    ],
  },
  {
    slug: 'legal-risk-detection',
    title: 'AI-Powered Legal Risk Detection',
    tagline: 'Helped publishers check for risky language before publication across six countries.',
    context: 'NewsGenie, Inc.',
    period: 'February 2026 – Present',
    role: 'Software Engineer',
    featured: false,
    problem: 'Editors needed to spot potentially risky wording while they could still revise an article.',
    constraints: [],
    approach: [
      'I built an AI tool that flags individual phrases and suggests safer wording. Editors can see the passage that needs attention alongside a suggested revision before publishing.',
    ],
    decisions: [],
    outcomes: [{ value: '6', label: 'Countries covered by pre-publication checks' }],
    stack: [],
  },
  {
    slug: 'ai-course-generation',
    title: 'Automated AI Course Generation',
    tagline: 'Automated the creation of 34 courses on AI adoption using Claude and ElevenLabs.',
    context: 'NewsGenie, Inc.',
    period: 'February 2026 – Present',
    role: 'Software Engineer',
    featured: false,
    problem: 'Creating a full series of AI-adoption courses by hand took substantial staff time.',
    constraints: [],
    approach: [
      'I automated course generation with Claude Opus 4.5, Claude Sonnet 4.6, and ElevenLabs. The workflow generated 34 courses and saved more than 1,000 hours of work annually.',
    ],
    decisions: [],
    outcomes: [
      { value: '1,000+', label: 'Hours saved annually' },
      { value: '34', label: 'AI-adoption courses generated' },
    ],
    stack: [{ group: 'Generation', items: ['Claude', 'ElevenLabs'] }],
  },
  {
    slug: 'lambdalens',
    title: 'LambdaLens',
    tagline: 'Built a serverless video analysis pipeline to process concurrent video streams while reducing infrastructure costs.',
    context: 'Personal project',
    period: 'Fall 2024',
    role: 'Architecture, implementation, cost tuning',
    featured: true,
    demo: 'lambdalens',
    demoNote:
      'Simulation. The topology follows the project architecture documented in the resume. Frames, logs, and timing values are illustrative. The relative cost comparison is calibrated only to the reported 50% reduction.',
    problem:
      'Analyzing video for faces and key scenes on a persistent GPU box meant paying for idle capacity between jobs, and a burst of uploads would queue behind whatever was already running.',
    constraints: [
      'Load was bursty and unpredictable, so fixed capacity was either wasteful or too small.',
      'Cold starts had to stay within an acceptable latency budget despite a heavy vision container.',
      'Every stage needed to be observable enough to debug a single failed frame.',
    ],
    approach: [
      'Uploads land in S3, which emits events into SQS. Lambda consumes that queue, so concurrency follows the actual arrival rate and there is no idle compute between bursts. A queue between storage and compute also means a spike is absorbed rather than dropped.',
      'FFmpeg decodes video into frames and OpenCV handles preprocessing before a ResNet-34 model classifies each frame. Running inference inside the same function avoids a network hop per frame.',
      'The container was the cost problem. Trimming layers, pruning build dependencies, and shrinking the image reduced cloud costs by 50%.',
      'Structured CloudWatch logs carry a correlation identifier through every stage, so a single frame can be traced end to end instead of guessing which invocation failed.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'The queue decouples arrival rate from processing rate, so bursts absorb instead of dropping.',
      nodes: [
        { id: 'up', label: 'Upload', sublabel: 'video', col: 0, row: 1, kind: 'client' },
        { id: 's3', label: 'S3', sublabel: 'object store', col: 1, row: 1, kind: 'store' },
        { id: 'sqs', label: 'SQS', sublabel: 'event queue', col: 2, row: 1, kind: 'queue' },
        { id: 'lam', label: 'Lambda pool', sublabel: 'FFmpeg + OpenCV', col: 3, row: 1, kind: 'compute' },
        { id: 'res', label: 'ResNet-34', sublabel: 'inference', col: 3, row: 0, kind: 'model' },
        { id: 'mongo', label: 'MongoDB', sublabel: 'detections', col: 4, row: 1, kind: 'store' },
        { id: 'cw', label: 'CloudWatch', sublabel: 'traces', col: 4, row: 2, kind: 'security' },
      ],
      edges: [
        { from: 'up', to: 's3' },
        { from: 's3', to: 'sqs', label: 'event', async: true },
        { from: 'sqs', to: 'lam', label: 'fan out', async: true },
        { from: 'lam', to: 'res' },
        { from: 'res', to: 'lam' },
        { from: 'lam', to: 'mongo' },
        { from: 'lam', to: 'cw', async: true },
      ],
    },
    decisions: [
      {
        title: 'Serverless instead of a persistent worker',
        choice: 'S3 events into SQS into Lambda.',
        rationale:
          'Workload arrived in bursts. Paying per invocation matched spend to actual usage and removed the idle cost entirely.',
        tradeoff:
          'Accepted cold starts and hard execution limits, which constrained how large a single unit of work could be.',
      },
      {
        title: 'Optimize the image before optimizing the model',
        choice: 'Aggressive container slimming.',
        rationale:
          'Profiling showed image pull and initialization dominated cost, not inference. The cheapest 50% came from the build, not the math.',
        tradeoff:
          'A leaner image is more brittle. Dependencies have to be pinned deliberately, and upgrades break more visibly.',
      },
      {
        title: 'Correlation identifiers in structured logs',
        choice: 'One traceable identifier threaded through every stage.',
        rationale:
          'With concurrent invocations, unstructured logs make a single failure effectively unfindable.',
        tradeoff:
          'More log volume and cost, plus the discipline of passing context through every function boundary.',
      },
    ],
    outcomes: [
      { value: '50%', label: 'Cloud cost reduction' },
      { value: '90%+', label: 'Accuracy on unseen video' },
    ],
    stack: [
      { group: 'Compute', items: ['AWS Lambda', 'Docker'] },
      { group: 'Vision', items: ['OpenCV', 'FFmpeg', 'ResNet-34'] },
      { group: 'Data', items: ['S3', 'SQS', 'MongoDB'] },
      { group: 'Observability', items: ['CloudWatch'] },
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/sky021/LambdaLens' }],
  },
  {
    slug: 'particle-tracking',
    title: 'Soil Particle Tracking Pipeline',
    tagline: 'Built a serverless computer vision pipeline that helps civil engineers study soil behavior under vehicle loads.',
    context: 'Arizona State University',
    period: 'August 2024 – July 2025',
    role: 'AI Engineer',
    featured: true,
    demo: 'tracking',
    demoNote:
      'Simulation. Particle motion is generated in the browser to demonstrate the tracking and re-identification behaviour, including an occlusion event. It is not real research footage.',
    problem:
      'Geotechnical researchers were measuring soil particle movement by hand, frame by frame. A single experimental cycle consumed around forty hours of manual annotation, which capped how many experiments could realistically be run.',
    constraints: [
      'Particles are small, numerous, and visually near-identical, so appearance alone cannot distinguish them.',
      'Particles constantly occlude one another, and a broken track corrupts the displacement measurement it feeds.',
      'Results had to be reproducible across machines to be defensible in research.',
    ],
    approach: [
      'YOLOv8 handles detection and FairMOT supplies re-identification embeddings, so a particle that disappears behind another can be matched back to its original track when it reappears rather than being counted as a new object.',
      'The pipeline runs on AWS Lambda against S3, processing segments in parallel. Splitting the work by segment is what turned a forty-hour serial annotation cycle into a two-hour parallel one.',
      'Docker and Terraform pin the environment and the infrastructure together, which reduced the configuration drift that had made earlier runs difficult to reproduce and cut new-environment setup time by 90%.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'Re-identification is what keeps a track alive through occlusion.',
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
        { from: 's3', to: 'yolo', label: 'parallel', async: true },
        { from: 's3', to: 'fair', async: true },
        { from: 'yolo', to: 'assoc', label: 'boxes' },
        { from: 'fair', to: 'assoc', label: 'embeddings' },
        { from: 'assoc', to: 'out' },
      ],
    },
    decisions: [
      {
        title: 'Pair detection with re-identification',
        choice: 'YOLOv8 for detection, FairMOT embeddings for identity.',
        rationale:
          'Detection alone loses a particle the moment it is occluded. Identity embeddings let the tracker recover the original track instead of fragmenting it.',
        tradeoff:
          'Higher compute per frame and a second model to tune and keep in step with the detector.',
      },
      {
        title: 'Parallelize by video segment',
        choice: 'Independent Lambda invocations per segment.',
        rationale:
          'Independent segments can run in parallel, reducing the time researchers wait for results.',
        tradeoff:
          'Tracks that span a segment boundary need stitching, which is extra logic and a source of subtle error.',
      },
      {
        title: 'Treat reproducibility as infrastructure',
        choice: 'Docker images plus Terraform-defined environments.',
        rationale:
          'Research conclusions are only as good as the ability to re-run them. Pinning both code and infrastructure reduced configuration mismatches.',
        tradeoff:
          'Slower initial setup and a requirement that collaborators work through the toolchain rather than around it.',
      },
    ],
    outcomes: [
      { value: '95%', label: 'Less analysis time', detail: '40hr to 2hr per cycle' },
      { value: '3,500+', label: 'Soil particles tracked' },
      { value: '0.82', label: 'mAP' },
      { value: '90%', label: 'Less setup time', detail: 'Docker + Terraform' },
    ],
    stack: [
      { group: 'Vision', items: ['YOLOv8', 'FairMOT', 'PyTorch', 'OpenCV'] },
      { group: 'Cloud', items: ['AWS Lambda', 'S3', 'CloudWatch'] },
      { group: 'Infra', items: ['Docker', 'Terraform'] },
    ],
  },
  {
    slug: 'financial-middleware',
    title: 'Financial Systems Automation',
    tagline: 'Automated configuration management and improved financial system performance, security, and traceability.',
    context: 'LTIMindtree · Citi',
    period: 'January 2023 – November 2023',
    role: 'Software Engineer',
    featured: false,
    problem:
      'Configuration changes across financial environments were applied by hand. That is slow, and in a regulated system it is also a compliance liability because there is no reliable record of who changed what.',
    constraints: [
      'Every change needed an attributable audit trail.',
      'Access had to be role-scoped, not shared.',
      'Nothing could ship without passing quality gates.',
    ],
    approach: [
      'A Node.js middleware layer with an Angular front end replaced manual configuration steps with reviewed, repeatable operations, so the same change could be promoted across environments without hand-editing.',
      'Security was built into the layer rather than bolted on: single sign-on for identity, role-based access control for authorization, and full audit logging so every mutation is attributable after the fact.',
      'Throughput came from the data layer. Oracle PL/SQL tuning, REST integration, and parallel execution together moved processing 35% faster.',
      'A Jenkins pipeline with Docker, Kubernetes, and SonarQube enforced code review and static analysis as a merge requirement rather than a convention.',
    ],
    diagram: {
      cols: 4,
      rows: 3,
      caption: 'Identity and audit wrap the middleware rather than living inside individual services.',
      nodes: [
        { id: 'ui', label: 'Angular', sublabel: 'operator console', col: 0, row: 1, kind: 'client' },
        { id: 'sso', label: 'SSO + RBAC', sublabel: 'identity', col: 1, row: 0, kind: 'security' },
        { id: 'mw', label: 'Node.js', sublabel: 'middleware', col: 1, row: 1, kind: 'gateway' },
        { id: 'ora', label: 'Oracle', sublabel: 'PL/SQL', col: 2, row: 1, kind: 'store' },
        { id: 'audit', label: 'Audit log', sublabel: 'attribution', col: 2, row: 2, kind: 'security' },
        { id: 'ci', label: 'Jenkins', sublabel: 'CI/CD gates', col: 3, row: 1, kind: 'compute' },
      ],
      edges: [
        { from: 'ui', to: 'mw' },
        { from: 'sso', to: 'mw', label: 'verify' },
        { from: 'mw', to: 'ora' },
        { from: 'mw', to: 'audit', async: true },
        { from: 'ora', to: 'ci', label: 'promote' },
      ],
    },
    decisions: [
      {
        title: 'Audit logging as a first-class feature',
        choice: 'Every mutation recorded with actor and payload.',
        rationale:
          'In a financial system, being unable to answer who changed a value is itself the defect.',
        tradeoff: 'Additional write volume and storage on every operation.',
      },
      {
        title: 'Quality gates enforced in the pipeline',
        choice: 'SonarQube and mandatory review wired into Jenkins.',
        rationale:
          'Standards that live in documentation get skipped under deadline; standards that block a merge do not.',
        tradeoff: 'Slower merges and occasional friction over false positives.',
      },
    ],
    outcomes: [
      { value: '35%', label: 'Faster data processing' },
      { value: 'SSO + RBAC', label: 'Access hardening' },
    ],
    stack: [
      { group: 'Application', items: ['Node.js', 'Angular'] },
      { group: 'Data', items: ['Oracle PL/SQL', 'REST APIs'] },
      { group: 'Delivery', items: ['Jenkins', 'Docker', 'Kubernetes', 'SonarQube'] },
    ],
  },
  {
    slug: 'master-data-pipeline',
    title: 'Enterprise Master Data Pipeline',
    tagline: 'Consolidated 10M fragmented customer records into 2.5M unique customer profiles.',
    context: 'LTIMindtree · Avery Dennison',
    period: 'August 2021 – December 2022',
    role: 'Software Engineer',
    featured: false,
    problem:
      'Customer data lived in regional systems that disagreed with each other. The same customer existed several times over under different spellings, which made unified CRM reporting and any downstream analytics unreliable.',
    constraints: [
      'Source systems could not be changed, only read.',
      'Merging distinct customers is a worse failure than leaving duplicates, so matching had to be conservative.',
      'Data quality needed to be demonstrable, not asserted.',
    ],
    approach: [
      'An Informatica ETL pipeline consolidates ten million records from the regional systems into a single master flow, normalizing formats before any matching is attempted.',
      'Deduplication and automated validation testing run inside the pipeline, which moved data-quality metrics four-fold. The improvement came from measuring quality continuously rather than auditing it periodically.',
      'Python, Oracle PL/SQL, and REST enrichment lifted legacy pipeline efficiency by 30%, largely by replacing row-at-a-time work with set-based operations.',
      'The result is 2.5 million golden records published to downstream Oracle CRM/CX systems as the authoritative customer view for AI-driven analytics.',
    ],
    diagram: {
      cols: 5,
      rows: 3,
      caption: 'Validation runs inside the pipeline, so quality is measured continuously rather than audited later.',
      nodes: [
        { id: 'src', label: 'Regional systems', sublabel: '10M records', col: 0, row: 1, kind: 'store' },
        { id: 'etl', label: 'Informatica', sublabel: 'ETL', col: 1, row: 1, kind: 'compute' },
        { id: 'enr', label: 'Enrichment', sublabel: 'Python + REST', col: 2, row: 0, kind: 'compute' },
        { id: 'dedup', label: 'Dedup', sublabel: 'match rules', col: 2, row: 2, kind: 'compute' },
        { id: 'gold', label: 'Golden records', sublabel: '2.5M', col: 3, row: 1, kind: 'store' },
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
        title: 'Conservative match thresholds',
        choice: 'Prefer leaving a duplicate over merging two real customers.',
        rationale:
          'An incorrect merge is very hard to unwind and corrupts downstream reporting silently. A surviving duplicate is visible and fixable.',
        tradeoff: 'A residual duplicate rate that needs periodic manual review.',
      },
      {
        title: 'Validation inside the pipeline',
        choice: 'Automated quality tests on every run.',
        rationale:
          'Continuous measurement is what produced the four-fold data-quality improvement; periodic audits only find problems long after they land.',
        tradeoff: 'Longer runtimes and a test suite that must evolve with the data.',
      },
    ],
    outcomes: [
      { value: '10M', label: 'Records consolidated' },
      { value: '2.5M', label: 'Unique customer profiles' },
      { value: '4x', label: 'Data-quality improvement' },
      { value: '30%', label: 'Pipeline efficiency gain' },
    ],
    stack: [
      { group: 'Pipeline', items: ['Informatica ETL', 'Python', 'Oracle PL/SQL'] },
      { group: 'Integration', items: ['REST APIs', 'Oracle CRM/CX'] },
    ],
  },
]

export const featuredCaseStudies = caseStudies.filter((study) => study.featured)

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
