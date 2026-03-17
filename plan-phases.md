Project Phases Plan

Phase 0: Current Directory Review
- Confirm existing structure: frontend/, backend/, plan.md
- Decide shared configs and environment variables
- Align roles and flow in plan.md with implementation

Phase 1: Backend Foundations
- Backend project structure in backend/
- Configure Express app entry in backend/src/index.js
- Set up environment config and JWT secrets
- Add PostgreSQL connection in backend/src/db/
- Define models for School, Class, Student, Submission, User
- Create migrations/schema in backend/database/schema.sql

Phase 2: Authentication and Authorization
- Implement user registration/login in backend/src/controllers/authController.js
- JWT middleware in backend/src/middleware/authMiddleware.js
- Role-based access control for volunteer, teacher, mentor, admin

Phase 3: Student and Portfolio APIs
- CRUD for students and classes in backend/src/controllers/
- Submission upload endpoint with file handling
- AI integration service in backend/src/services/aiService.js
- PDF generation in backend/src/services/pdfService.js
- Store file paths/URLs in Submission

Phase 4: Frontend Foundations
- Bootstrap React app in frontend/
- Set up routing and auth flow
- Create shared layout with Sidebar

Phase 5: Volunteer/Teacher Workflow UI
- Student selection screen
- Upload form for handwriting image
- AI output preview and edit
- Portfolio preview and generate/download

Phase 6: Mentor/Admin Views
- Portfolio library with search/filter
- Student list view
- Admin analytics dashboard

Phase 7: Integration and QA
- Connect frontend to backend API in frontend/src/services/api.js
- Validate role permissions
- Test file uploads, AI calls, PDF generation
- Fix edge cases and data validation

Phase 8: Deployment Readiness
- Add environment examples
- Document run steps
- Confirm storage strategy (local or S3 compatible)

What To Do In This Directory Now

1) Backend Setup (backend/)
- Install dependencies: express, pg, jsonwebtoken, bcrypt, multer
- Confirm database connection in backend/src/db/index.js
- Expand controllers/routes for auth, students, submissions
- Add PDF and AI service wiring

2) Database (backend/database/)
- Update schema.sql with tables and relationships
- Ensure foreign keys for class_id, student_id, school_id

3) Frontend Setup (frontend/)
- Install dependencies: react-router, axios, charting library
- Build pages in frontend/src/components/
- Wire API calls in frontend/src/services/api.js

4) Shared
- Create .env examples for backend and frontend
- Document scripts in backend/package.json and frontend/package.json
