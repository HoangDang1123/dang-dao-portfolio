export interface Skill {
  id: string
  name: string
  /** Proficiency 0–100 */
  level: number
  description: string
  /** Logo image path — e.g. /image/skills/typescript.png */
  image: string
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
      { id: 'typescript', name: 'TypeScript', level: 90, description: 'Statically-typed JavaScript for scalable applications.', image: '/image/skills/typescript.png' },
      { id: 'javascript', name: 'JavaScript', level: 90, description: 'Core language for interactive web development.', image: '/image/skills/javascript.png' },
      { id: 'html', name: 'HTML', level: 92, description: 'Semantic markup for structured, accessible pages.', image: '/image/skills/html.png' },
      { id: 'css', name: 'CSS', level: 88, description: 'Responsive layouts and modern styling techniques.', image: '/image/skills/css.png' },
    ],
  },
  {
    id: 'frameworks',
    labelKey: 'section.skills.frameworks',
    skills: [
      { id: 'nextjs', name: 'Next.js', level: 88, description: 'React framework for SSR and static sites.', image: '/image/skills/nextjs.png' },
      { id: 'reactjs', name: 'React', level: 90, description: 'Component-based UI library for dynamic interfaces.', image: '/image/skills/reactjs.png' },
      { id: 'angular', name: 'Angular', level: 80, description: 'Enterprise framework for large-scale single-page applications.', image: '/image/skills/angular.png' },
      { id: 'nodejs', name: 'Node.js', level: 88, description: 'JavaScript runtime for building scalable server-side applications.', image: '/image/skills/nodejs.png' },
      { id: 'expressjs', name: 'Express.js', level: 82, description: 'Minimal and flexible Node.js web framework for building APIs.', image: '/image/skills/expressjs.png' },
    ],
  },
  {
    id: 'databases',
    labelKey: 'section.skills.databases',
    skills: [
      { id: 'sqlserver', name: 'SQL Server', level: 82, description: 'Relational database management with T-SQL.', image: '/image/skills/sqlserver.png' },
      { id: 'mongodb', name: 'MongoDB', level: 78, description: 'Document-oriented NoSQL database for flexible data.', image: '/image/skills/mongodb.png' },
      { id: 'firebase', name: 'Firebase', level: 75, description: 'Backend-as-a-service for auth, database and hosting.', image: '/image/skills/firebase.png' },
      { id: 'postgresql', name: 'PostgreSQL', level: 80, description: 'Advanced open-source relational database system.', image: '/image/skills/postgresql.png' },
    ],
  },
  {
    id: 'tools',
    labelKey: 'section.skills.tools',
    skills: [
      { id: 'git', name: 'Git', level: 90, description: 'Distributed version control for source management.', image: '/image/skills/git.png' },
      { id: 'github', name: 'GitHub', level: 88, description: 'Hosting and collaboration platform for Git repositories.', image: '/image/skills/github.png' },
      { id: 'vercel', name: 'Vercel', level: 85, description: 'Frontend cloud platform for deployment at scale.', image: '/image/skills/vercel.png' },
      { id: 'figma', name: 'Figma', level: 70, description: 'Collaborative interface design and prototyping.', image: '/image/skills/figma.png' },
    ],
  },
  {
    id: 'ai_tools',
    labelKey: 'section.skills.ai_tools',
    skills: [
      { id: 'codex', name: 'Codex', level: 88, description: 'AI-powered coding assistant for faster, smarter development.', image: '/image/skills/codex.png' },
      { id: 'chatgpt', name: 'ChatGPT', level: 92, description: 'Conversational AI for ideation, debugging, and code review.', image: '/image/skills/chatgpt.png' },
      { id: 'opencode', name: 'OpenCode', level: 90, description: 'AI coding agent that helps build and ship software.', image: '/image/skills/opencode.png' },
    ],
  },
]
