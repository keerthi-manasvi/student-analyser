# Student Result Analyser

React (Vite) + Bootstrap frontend, Node.js + Express + Prisma backend.

## Setup

1. Create `.env` from `.env.example` and fill values.
2. Start Postgres (Docker or local).
3. Backend:
   - cd backend
   - npm install
   - npx prisma generate
   - npx prisma migrate dev
   - node prisma/seed.js
   - npm run dev
4. Frontend:
   - cd frontend
   - npm install
   - npm run dev
5. Open http://localhost:5173
   - Login: admin@example.com / admin123

## Notes

- Upload CSV/Excel/PDF with columns: rollNo, courseCode, obtainedMarks, maxMarks, component.
- Configure grade policy on Dashboard.
- Generate reports and view analytics from respective pages.
