# JobTrack

Job application tracker built with the MERN stack.

## Features
- JWT auth (register, login, protected routes)
- CRUD for job applications
- Status pipeline: Wishlist, Applied, Interview, Offer, Rejected
- Search, status filter, live stats (MongoDB aggregation)

## Stack
React (Vite), React Router, Axios, Node, Express, MongoDB, Mongoose, bcrypt, JWT, HTML5, CSS3

## Run
```bash
cd server && cp .env.example .env && npm install && npm run dev
cd client && npm install && npm run dev
```
Open http://localhost:5173 (MongoDB must be running locally or set MONGO_URI to Atlas).

## API
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Current user |
| GET | /api/jobs?status=&q= | List and filter |
| GET | /api/jobs/stats | Counts per status |
| POST | /api/jobs | Create |
| PUT | /api/jobs/:id | Update |
| DELETE | /api/jobs/:id | Delete |
