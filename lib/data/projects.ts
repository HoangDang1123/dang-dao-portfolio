export interface ProjectEntry {
  id: string
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
}

export const projects: ProjectEntry[] = [
  {
    id: '1',
    technologies: ['Next.js', 'TypeScript', 'D3.js', 'WebSocket', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
  {
    id: '2',
    technologies: ['React', 'Node.js', 'OpenAI API', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
  {
    id: '3',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Stripe API', 'Docker'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
  {
    id: '4',
    technologies: ['Go', 'Cobra', 'GitHub API', 'YAML', 'Shell'],
    repoUrl: 'https://github.com/example',
  },
  {
    id: '5',
    technologies: ['TypeScript', 'WebGPU', 'Canvas API', 'WebSocket', 'Rust'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
  {
    id: '6',
    technologies: ['React', 'TypeScript', 'WebSocket', 'ClickHouse', 'Docker'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
  {
    id: '7',
    technologies: ['Go', 'gRPC', 'Kafka', 'PostgreSQL', 'Kubernetes'],
    repoUrl: 'https://github.com/example',
  },
  {
    id: '8',
    technologies: ['Node.js', 'OAuth2', 'JWT', 'Redis', 'TypeScript'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
  },
]
