# ShikshaPortfolio (Teach For India)

Student Portfolio Management System for Teach For India volunteers,mentors, admin. The app converts handwritten student writing into a structured, one-page portfolio PDF that teachers and mentors can view and share.

## Highlights
- Role-based access (volunteer, teacher, mentor, admin)
- Student master list for SVP School
- Handwritten writing upload + AI text improvement
- Portfolio preview + PDF generation
- Search, filter, and admin analytics

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Auth: JWT
- File storage: local `/uploads`
- AI: Grok API (xAI)
- PDF: pdf-lib

## User Roles
- Volunteer: upload writing, edit AI output, generate and download portfolio
- Teacher: upload writing, edit AI output, generate and download portfolio
- Mentor: view/search/download portfolios (read-only)
- Admin: mentor permissions + manage students/classes + analytics

## Project Structure
```
TFI/
  backend/           # Express API, DB models, services
  frontend/          # React UI (Vite)
  uploads/           # Local file storage (served by backend)
  plan.md            # Product scope and requirements
  changes-update.md  # Known changes and fixes to apply
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB instance (local or hosted)

### 1) Install dependencies
```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2) Configure environment variables
Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shiksha-portfolio
GROK_API_KEY=your_grok_api_key
GROK_MODEL=your_grok_model
```

Create `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Notes:
- If `GROK_API_KEY` or `GROK_MODEL` is not set, the backend returns mock AI output.
- The backend serves `/uploads` for file access.

### 3) Run the app (dev)
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000

### 4) Production build (optional)
```bash
cd frontend
npm run build
```
Then start backend with `NODE_ENV=production`. It will serve `frontend/dist`.

## API Overview
Base URL: `/api`
- `POST /auth/register` and `POST /auth/login`
- `GET /students`, `POST /students`, `PUT /students/:id`
- `POST /submissions` for writing upload and AI processing
- `GET /submissions` for portfolio library

(See controllers/routes for full details.)

## Database Notes
- The app uses MongoDB through Mongoose.
- `backend/database/schema.sql` is a legacy SQL schema reference and is not used in the current app.

## AI + PDF Flow
1. Upload handwriting image
2. Backend calls Grok API
3. Receive original and improved text
4. User edits and confirms
5. Backend generates 1-page PDF

## Known Fixes / TODO
See `changes-update.md` for the current fix list and role/field alignment notes.

## License
Private / internal project for Teach For India volunteering.
