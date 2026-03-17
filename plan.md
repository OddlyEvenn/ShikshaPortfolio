Build a full-stack web application (ShikshaPortfolio) for a Student Portfolio Management System for Teach For India volunteering.

TECH STACK:
- Frontend: React (with modern UI, responsive design)
- Backend: Node.js + Express.js
- Database: PostgreSQL
- Authentication: JWT based login
- File storage: Local storage or AWS S3 compatible
- AI integration: External API (Grok API) for image text extraction and content improvement
- PDF generation: Server-side PDF generation
- Architecture: REST API based

PROJECT GOAL:
The system generates AI-based one-page student portfolios from handwritten student submissions. Admin maintains the master student list (name, id). Volunteers, teachers, and admins select a student, upload handwritten writing images, AI improves text, and the system generates a structured portfolio PDF. Teachers, volunteers, and admins can view and manage portfolios.

The system is currently only for ONE SCHOOL: "SVP School".

------------------------------------------------

USER ROLES:

1. VOLUNTEER
- Login
- Select student from existing list
- Upload student photo (if missing) and handwritten writing image
- Send writing image to AI API
- Receive structured improved text
- Preview AI output
- Edit AI output manually
- Generate 1-page portfolio
- Save portfolio PDF
- Download portfolio

2. TEACHER
- Login
- Select student from existing list
- Upload handwritten writing image
- Preview AI output
- Edit AI output manually
- Generate 1-page portfolio
- View and download portfolio

3. MENTOR
- Login
- View all student portfolios
- Search students
- Filter by class
- View portfolio
- Download portfolio
- Share portfolio link
- Cannot edit

4. ADMIN
- All mentor features
- Manage students (master list with name and id)
- Manage classes
- View analytics dashboard
- See statistics:
  - total students
  - portfolios created
  - student performance tags
  - improvement tracking

------------------------------------------------

DATA STRUCTURE:

School:
- id
- name (default: SVP School)

Class:
- id
- name
- school_id

Student:
- id
- name
- class_id
- photo_url
- created_at

Submission:
- id
- student_id
- writing_image_url
- original_text
- ai_improved_text
- portfolio_pdf_url
- created_at

User:
- id
- name
- email
- password_hash
- role (volunteer, mentor, admin)

------------------------------------------------

APPLICATION FLOW:

1. Admin maintains the student list (name, id)
2. Volunteer/teacher/admin logs in
3. Selects student
4. Uploads handwritten writing image
5. Backend sends image to AI API
6. AI returns structured improved content
7. Show before/after preview
8. Volunteer/teacher/admin approves or edits
9. System generates one-page portfolio
10. Portfolio saved as PDF
11. Portfolio stored in centralized storage
12. Teachers, volunteers, mentors, and admins can view and download
13. Admin can see analytics

------------------------------------------------

PORTFOLIO TEMPLATE REQUIREMENTS:

Generate a one-page standardized layout including:

- Student photo
- Student name
- About Me section
- Interests
- Strengths
- Dreams / Goals
- Clean simple design
- Same template for all students

Use HTML template → convert to PDF.

------------------------------------------------

UI REQUIREMENTS:

Create modern dashboard UI with:

- Role-based dashboard
- Sidebar navigation
- Upload forms
- Portfolio preview screen
- Table view of students
- Portfolio library page
- Admin analytics charts

Use clean minimal design.

------------------------------------------------

BACKEND REQUIREMENTS:

- REST APIs
- JWT authentication middleware
- Role-based authorization
- File upload handling
- AI API integration module
- PDF generation module
- PostgreSQL models and migrations

------------------------------------------------

FEATURE REQUIREMENTS:

- Role-based login system
- Student management
- Image upload
- AI processing integration
- Portfolio generation
- PDF download
- Centralized portfolio storage
- Search and filter
- Analytics dashboard for admin

------------------------------------------------

DELIVERABLE STRUCTURE:

Generate:

- Frontend React project
- Backend Express project
- PostgreSQL schema
- API routes
- Database models
- Authentication flow
- AI integration service
- Portfolio generation module
- Basic UI pages

Follow clean code structure and production best practices.