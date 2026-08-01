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
    startDate: '2023-01',
    endDate: null,
    current: true,
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: '2',
    startDate: '2021-06',
    endDate: '2022-12',
    current: false,
    technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'AWS'],
  },
  {
    id: '3',
    startDate: '2020-03',
    endDate: '2021-05',
    current: false,
    technologies: ['React', 'TypeScript', 'Redux', 'SCSS', 'Jest'],
  },
  {
    id: '4',
    startDate: '2019-01',
    endDate: '2020-02',
    current: false,
    technologies: ['JavaScript', 'PHP', 'MySQL', 'WordPress', 'HTML/CSS'],
  },
]
