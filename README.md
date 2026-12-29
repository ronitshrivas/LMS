# Steam Innovation Nepal LMS (Frontend Demo)

Steam Innovation Nepal runs as a client-side Learning Management System built with React 19, Vite 7, and Tailwind CSS 4. You get a Manager workspace, a Student learning path, and four seeded Semester 1 Informatics courses stored in `localStorage`. No backend server or database setup required.

## Demo Accounts

Open `/manager/sign-in` or `/student/sign-in` and click **Fill Demo Login**, or enter these credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| Manager | `admin@mail.com` | `admin123` |
| Student | `student@mail.com` | `admin123` |

You can also register a new Manager account at `/manager/sign-up`.

## Features

### Student Workspace
- Track your level, total XP, and daily streak from the dashboard.
- Filter enrolled courses by category or search by title.
- Follow each course through a numbered lesson path with progress bars.
- Complete video and reading chapters to earn +25 XP per lesson.
- Adjust reading comfort with font size controls (`A-`, `A`, `A+`) and paper tints (`Warm Paper`, `Soft Sepia`, `Cozy Sand`).

### Manager Workspace
- View live counts for students, courses, video lessons, reading lessons, and completion rate.
- Create, edit, and delete courses with custom cover image uploads.
- Author lessons using YouTube video IDs or CKEditor 5 rich text.
- Register students, update profiles, and enroll or remove learners per course.
- Preview any course using the student lesson player.

## Seeded Courses (Informatics Semester 1)

1. **Algoritma & Pemrograman Dasar** (Pemrograman)
2. **Logika Informatika & Matematika Diskrit** (Matematika & Logika)
3. **Pengantar Teknologi Informasi** (Sistem Komputer)
4. **Kalkulus Dasar untuk Informatika** (Matematika & Logika)

All edits persist in your browser under `localStorage` key `STEAM_INNOVATION_NEPAL_DEMO_STORE_V1`. Clear site storage to restore the initial dataset.

## Tech Stack

- **UI & Routing:** React 19, React Router 7, Tailwind CSS 4 (`@tailwindcss/typography`)
- **State & Forms:** TanStack Query, React Hook Form, Zod
- **Rich Text:** CKEditor 5
- **Storage:** Client-side `demoStore.js` with `localStorage` persistence
- **Deployment:** Vite 7 + `vercel.json` SPA rewrites

## Run Locally

```bash
git clone https://github.com/your-username/lms-demo.git
cd lms-demo
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

Import this repository into Vercel with the default Vite preset (`npm run build`, output directory `dist`). The included `vercel.json` handles client-side route rewrites so deep links and page refreshes work on every path.

## Project Structure

```text
lms-demo/
├── public/
│   └── uploads/           # Seeded course thumbnails and student avatars
├── src/
│   ├── components/        # Layout, Sidebar, Header, BrandLogo, SVG icons, modals
│   ├── pages/             # Landing, Auth, Manager, and Student views
│   ├── router/            # React Router loaders and route guards
│   ├── services/          # Client-side auth, course, student, and overview services
│   └── utils/             # demoStore.js, zodSchema.js, constants
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```
