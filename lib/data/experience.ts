export interface ExperienceEntry {
  id: string
  startDate: string
  endDate: string | null
  current: boolean
  technologies: string[]
}

export const experiences: ExperienceEntry[] = [
  {
    id: '1',
    startDate: '2025-05',
    endDate: '2026-07',
    current: false,
    technologies: ['React', 'Node.js', 'SQL Server', 'Angular', 'TypeScript'],
  },
  {
    id: '2',
    startDate: '2024-06',
    endDate: '2024-08',
    current: false,
    technologies: ['React', 'REST API', 'JavaScript', 'HTML', 'CSS'],
  },
]
