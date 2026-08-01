# Portfolio Manager

A headless CMS / admin dashboard to manage the portfolio site.

## Features

### Authentication
- Admin login (email + password)
- JWT-based session or NextAuth
- Role-based access (admin only)

### CV Management
- Upload / replace CV PDF
- Preview current CV
- Download stats (optional)

### User Messages
- View messages submitted via Contact form
- Mark as read / unread
- Delete messages
- Reply via email (mailto: link)
- Export as CSV

### Profile Info
- Edit name, title, bio, avatar
- Update social links (GitHub, LinkedIn, email)

### Projects CRUD
- Title, description, tech stack, live URL, repo URL
- Cover image upload
- Drag-to-reorder
- Publish / draft toggle

### Skills Management
- Add / edit / delete skills
- Group by category (Frontend, Backend, Tools)
- Optional proficiency %
- Drag-to-reorder within category

### Experience CRUD
- Company, role, dates, description
- Current job toggle
- Order by date or drag-to-reorder

### Media Library
- Upload images (project covers, avatars)
- Reuse across entries

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) — same monorepo or separate |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth v5 |
| UI | Same design system (Tailwind + shadcn-like components) |
| File Upload | Uploadthing or S3-compatible |
| API | Next.js Route Handlers (REST) |
| Deployment | Same Vercel project or subdomain |

## Implementation Order

1. Auth — login page, session middleware, protected layout
2. Dashboard layout — sidebar nav, stats overview
3. Messages — read / delete inbox
4. Profile — edit basic info
5. Projects — full CRUD with image upload
6. Skills — add / edit / reorder
7. Experience — add / edit / delete
8. CV upload
9. Media library

## API Routes

```
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/profile
PUT    /api/profile
GET    /api/messages
PATCH  /api/messages/:id
DELETE /api/messages/:id
GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
PATCH  /api/projects/:id/reorder
GET    /api/skills
POST   /api/skills
PUT    /api/skills/:id
DELETE /api/skills/:id
PATCH  /api/skills/:id/reorder
GET    /api/experience
POST   /api/experience
PUT    /api/experience/:id
DELETE /api/experience/:id
POST   /api/upload
```

## Database Schema (Prisma)

```prisma
model Admin {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String   // hashed
  createdAt DateTime @default(now())
}

model Profile {
  id       String  @id @default("default")
  name     String
  title    String
  bio      String
  email    String
  github   String
  linkedin String
  avatar   String?
  cvUrl    String?
}

model Message {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String
  message   String
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}

model Project {
  id          String   @id @default(cuid())
  title       String
  description String
  tech        String[] // comma-separated or JSON
  liveUrl     String?
  repoUrl     String?
  image       String?
  published   Boolean  @default(true)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}

model Skill {
  id       String @id @default(cuid())
  name     String
  category String // Frontend | Backend | Tools
  level    Int?   // 0–100
  order    Int    @default(0)
}

model Experience {
  id        String   @id @default(cuid())
  company   String
  role      String
  startDate DateTime
  endDate   DateTime?
  current   Boolean  @default(false)
  description String
  order     Int      @default(0)
  createdAt DateTime @default(now())
}
```
