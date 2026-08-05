export interface ProjectEntry {
  id: string
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
  /** Project preview image — drop the matching file into public/image/projects/, e.g. /image/projects/1.png */
  image?: string
  images?: string[]
}

export const projects: ProjectEntry[] = [
  {
    id: '1',
    technologies: [
      'Next.js',
      'TypeScript',
      'MongoDB',
      'Tailwind CSS',
      'REST API'
    ],
    liveUrl: 'https://share-and-care-client.vercel.app/',
    repoUrl: 'https://github.com/HoangDang1123/share-and-care-ecommerce-client',
    image: '/image/projects/share-and-care-client.png',
  },
  {
    id: '2',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Three.js',
      'React Three Fiber',
      'Framer Motion',
    ],
    liveUrl: 'https://dang-dao-portfolio.vercel.app/',
    repoUrl: 'https://github.com/HoangDang1123/dang-dao-portfolio',
    image: '/image/projects/dang-dao-portfolio.png',
  },
  {
    id: '3',
    technologies: [
      'Next.js',
      'TypeScript',
      'HTML5 Canvas API',
      'Tailwind CSS',
    ],
    liveUrl: 'https://draw-camera-tool.vercel.app/',
    repoUrl: 'https://github.com/HoangDang1123/draw-camera-tool',
    image: '/image/projects/draw-camera-tool.png',
  },
  {
    id: '4',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
    ],
    liveUrl: 'https://ntu-review-hub.vercel.app/',
    repoUrl: 'https://github.com/HoangDang1123/ntu-review-hub',
    image: '/image/projects/ntu-review-hub.png',
  },
  {
    id: '5',
    technologies: [
      'Java',
      'Android Studio',
      'Firebase',
      'Material Design',
    ],
    repoUrl: 'https://github.com/HoangDang1123/MobileProgramming_Project_BookApp',
    images: [
      '/image/projects/book-app-3.png',
      '/image/projects/book-app-1.png',
      '/image/projects/book-app-2.png',
    ],
  }
]