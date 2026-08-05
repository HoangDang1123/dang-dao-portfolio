export interface Skill {
  id: string
  name: string
  /** Proficiency 0–100 */
  level: number
  description: string
  /** Logo image path — e.g. /image/skills/typescript.png */
  image: string
  /** Which edge (0–5) this skill occupies around its category center hexagon */
  edgeIndex: number
  /** Key features of this technology */
  features: string[]
  /** Related technologies / where this is used */
  relatedTech: string[]
}

export interface SkillCategory {
  id: string
  /** Translation key for the category label */
  labelKey: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    labelKey: 'section.skills.languages',
    skills: [
      {
        id: 'typescript',
        name: 'TypeScript',
        level: 90,
        description: 'Statically-typed JavaScript for scalable applications.',
        image: '/image/skills/typescript.png',
        edgeIndex: 0,
        features: ['Static type checking', 'Interfaces & generics', 'Enum support', 'Compile-time error detection'],
        relatedTech: ['JavaScript', 'React', 'Node.js', 'Next.js'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        level: 90,
        description: 'Core language for interactive web development.',
        image: '/image/skills/javascript.png',
        edgeIndex: 1,
        features: ['ES6+ syntax', 'Async/await', 'DOM manipulation', 'Functional programming'],
        relatedTech: ['TypeScript', 'React', 'Node.js', 'HTML', 'CSS'],
      },
      {
        id: 'html',
        name: 'HTML',
        level: 92,
        description: 'Semantic markup for structured, accessible pages.',
        image: '/image/skills/html.png',
        edgeIndex: 2,
        features: ['Semantic elements', 'Accessibility (ARIA)', 'Forms & validation', 'SEO fundamentals'],
        relatedTech: ['CSS', 'JavaScript', 'React'],
      },
      {
        id: 'css',
        name: 'CSS',
        level: 88,
        description: 'Responsive layouts and modern styling techniques.',
        image: '/image/skills/css.png',
        edgeIndex: 3,
        features: ['Flexbox & Grid', 'Custom properties', 'Animations', 'Responsive design'],
        relatedTech: ['HTML', 'Tailwind CSS', 'JavaScript'],
      },
    ],
  },
  {
    id: 'frameworks',
    labelKey: 'section.skills.frameworks',
    skills: [
      {
        id: 'nextjs',
        name: 'Next.js',
        level: 88,
        description: 'React framework for SSR and static sites.',
        image: '/image/skills/nextjs.png',
        edgeIndex: 0,
        features: ['Server-side rendering', 'Static site generation', 'App Router', 'API routes'],
        relatedTech: ['React', 'TypeScript', 'Vercel', 'Node.js'],
      },
      {
        id: 'reactjs',
        name: 'React',
        level: 90,
        description: 'Component-based UI library for dynamic interfaces.',
        image: '/image/skills/reactjs.png',
        edgeIndex: 1,
        features: ['Component architecture', 'Hooks & state management', 'Virtual DOM', 'Context API'],
        relatedTech: ['Next.js', 'TypeScript', 'JavaScript', 'Node.js'],
      },
      {
        id: 'angular',
        name: 'Angular',
        level: 80,
        description: 'Enterprise framework for large-scale single-page applications.',
        image: '/image/skills/angular.png',
        edgeIndex: 2,
        features: ['TypeScript-first', 'Dependency injection', 'RxJS & observables', 'CLI tooling'],
        relatedTech: ['TypeScript', 'HTML', 'CSS'],
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        level: 88,
        description: 'JavaScript runtime for building scalable server-side applications.',
        image: '/image/skills/nodejs.png',
        edgeIndex: 3,
        features: ['Event-driven architecture', 'npm ecosystem', 'Stream processing', 'REST APIs'],
        relatedTech: ['Express.js', 'JavaScript', 'TypeScript', 'MongoDB'],
      },
      {
        id: 'expressjs',
        name: 'Express.js',
        level: 82,
        description: 'Minimal and flexible Node.js web framework for building APIs.',
        image: '/image/skills/expressjs.png',
        edgeIndex: 4,
        features: ['Middleware pattern', 'Routing system', 'Template engines', 'Error handling'],
        relatedTech: ['Node.js', 'MongoDB', 'REST APIs'],
      },
    ],
  },
  {
    id: 'databases',
    labelKey: 'section.skills.databases',
    skills: [
      {
        id: 'sqlserver',
        name: 'SQL Server',
        level: 82,
        description: 'Relational database management with T-SQL.',
        image: '/image/skills/sqlserver.png',
        edgeIndex: 0,
        features: ['T-SQL queries', 'Stored procedures', 'Indexing & optimization', 'Reporting services'],
        relatedTech: ['PostgreSQL', 'Node.js', 'Express.js'],
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        level: 78,
        description: 'Document-oriented NoSQL database for flexible data.',
        image: '/image/skills/mongodb.png',
        edgeIndex: 1,
        features: ['Document storage', 'Aggregation pipeline', 'Indexing', 'Atlas cloud'],
        relatedTech: ['Node.js', 'Express.js', 'Firebase'],
      },
      {
        id: 'firebase',
        name: 'Firebase',
        level: 75,
        description: 'Backend-as-a-service for auth, database and hosting.',
        image: '/image/skills/firebase.png',
        edgeIndex: 2,
        features: ['Authentication', 'Firestore', 'Cloud functions', 'Real-time sync'],
        relatedTech: ['React', 'Next.js', 'MongoDB'],
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        level: 80,
        description: 'Advanced open-source relational database system.',
        image: '/image/skills/postgresql.png',
        edgeIndex: 3,
        features: ['Advanced SQL', 'JSON support', 'Extensibility', 'ACID compliance'],
        relatedTech: ['SQL Server', 'Node.js', 'Firebase'],
      },
    ],
  },
  {
    id: 'tools',
    labelKey: 'section.skills.tools',
    skills: [
      {
        id: 'git',
        name: 'Git',
        level: 90,
        description: 'Distributed version control for source management.',
        image: '/image/skills/git.png',
        edgeIndex: 0,
        features: ['Branching & merging', 'Stashing', 'Rebasing', 'Conflict resolution'],
        relatedTech: ['GitHub', 'Vercel', 'Node.js'],
      },
      {
        id: 'github',
        name: 'GitHub',
        level: 88,
        description: 'Hosting and collaboration platform for Git repositories.',
        image: '/image/skills/github.png',
        edgeIndex: 1,
        features: ['Pull requests', 'Actions CI/CD', 'Code review', 'Project boards'],
        relatedTech: ['Git', 'Vercel', 'Figma'],
      },
      {
        id: 'vercel',
        name: 'Vercel',
        level: 85,
        description: 'Frontend cloud platform for deployment at scale.',
        image: '/image/skills/vercel.png',
        edgeIndex: 2,
        features: ['Zero-config deploys', 'Edge functions', 'Analytics', 'Preview deployments'],
        relatedTech: ['Next.js', 'Git', 'GitHub'],
      },
      {
        id: 'figma',
        name: 'Figma',
        level: 70,
        description: 'Collaborative interface design and prototyping.',
        image: '/image/skills/figma.png',
        edgeIndex: 3,
        features: ['Vector design', 'Prototyping', 'Component library', 'Real-time collaboration'],
        relatedTech: ['CSS', 'HTML', 'GitHub'],
      },
    ],
  },
  {
    id: 'ai_tools',
    labelKey: 'section.skills.ai_tools',
    skills: [
      {
        id: 'codex',
        name: 'Codex',
        level: 88,
        description: 'AI-powered coding assistant for faster, smarter development.',
        image: '/image/skills/codex.png',
        edgeIndex: 0,
        features: ['Code generation', 'Multi-file editing', 'Terminal integration', 'Autonomous execution'],
        relatedTech: ['ChatGPT', 'OpenCode', 'GitHub'],
      },
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        level: 92,
        description: 'Conversational AI for ideation, debugging, and code review.',
        image: '/image/skills/chatgpt.png',
        edgeIndex: 1,
        features: ['Natural language processing', 'Code explanation', 'Debugging assistance', 'Research'],
        relatedTech: ['Codex', 'OpenCode', 'TypeScript'],
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        level: 90,
        description: 'AI coding agent that helps build and ship software.',
        image: '/image/skills/opencode.png',
        edgeIndex: 2,
        features: ['Autonomous coding', 'Codebase understanding', 'Multi-model support', 'Tool integration'],
        relatedTech: ['Codex', 'ChatGPT', 'Git'],
      },
    ],
  },
]
