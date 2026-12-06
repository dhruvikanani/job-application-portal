# Job Application Portal - RESTful API

A backend RESTful API built with **Node.js**, **Express.js**, and **MongoDB** that allows candidates to register, log in, upload their resumes, browse sample job listings, apply for jobs, and track their submitted applications.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **File Uploads:** Multer (Local storage for PDF/DOC/DOCX files)

---

## Project Structure

```text
job-application-portal/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── jobController.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── Application.js
│   ├── Job.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── jobRoutes.js
├── uploads/
├── .env.example
├── .gitignore
├── Job_Portal_API.postman_collection.json
├── package.json
├── README.md
└── server.js
```

---

## Setup & Installation Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-github-repository-url>
   cd job-application-portal
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory based on `.env.example` and add your credentials:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/jobportal
   JWT_SECRET=your_super_secret_jwt_key
   ```

4. **Run the server:**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```
   The server will start on `http://localhost:5000`.

---

## API Endpoint Documentation

### Base URL
- **Local:** `http://localhost:5000`
- **Live (Render):** `<your-render-deployed-url>`

> **Note:** Protected routes require an `Authorization` header in the format:  
> `Authorization: Bearer <your_jwt_token>`

---

### 1. Register a New Candidate
- **Endpoint:** `POST /api/auth/register`
- **Access:** Public

**Sample Request Body (`application/json`):**
```json
{
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "password": "password123"
}
```

**Sample Response (`201 Created`):**
```json
{
  "_id": "675021a1b9c8d20012345678",
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 2. Candidate Login
- **Endpoint:** `POST /api/auth/login`
- **Access:** Public

**Sample Request Body (`application/json`):**
```json
{
  "email": "riya@example.com",
  "password": "password123"
}
```

**Sample Response (`200 OK`):**
```json
{
  "_id": "675021a1b9c8d20012345678",
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "resumePath": "",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 3. Upload Resume
- **Endpoint:** `POST /api/auth/upload-resume`
- **Access:** Private (Requires JWT Token)
- **Content-Type:** `multipart/form-data`
- **Form Field:** `resume` (File: `.pdf`, `.doc`, or `.docx`, max size: 5MB)

**Sample Response (`200 OK`):**
```json
{
  "message": "Resume uploaded successfully",
  "resumePath": "uploads/675021a1b9c8d20012345678-1733300000000.pdf"
}
```

---

### 4. Get All Job Listings
- **Endpoint:** `GET /api/jobs`
- **Access:** Public *(Auto-seeds 3 sample jobs on the first request if the database is empty)*

**Sample Response (`200 OK`):**
```json
[
  {
    "_id": "675022b2b9c8d20012349999",
    "title": "Node.js Backend Developer",
    "company": "Potenz Technology",
    "location": "Remote / Hybrid",
    "salary": "6 - 10 LPA",
    "description": "Build scalable RESTful APIs using Node.js, Express, and MongoDB.",
    "createdAt": "2026-12-04T08:00:00.000Z",
    "updatedAt": "2026-12-04T08:00:00.000Z"
  }
]
```

---

### 5. Apply for a Job
- **Endpoint:** `POST /api/jobs/:jobId/apply`
- **Access:** Private (Requires JWT Token)
- **Notes:** Uses the candidate's previously uploaded resume, or accepts a new `resume` file via `multipart/form-data`.

**Sample Response (`201 Created`):**
```json
{
  "message": "Application submitted successfully",
  "application": {
    "_id": "675023c3b9c8d2001234aaaa",
    "user": "675021a1b9c8d20012345678",
    "job": "675022b2b9c8d20012349999",
    "resume": "uploads/675021a1b9c8d20012345678-1733300000000.pdf",
    "status": "Applied",
    "createdAt": "2026-12-04T08:10:00.000Z"
  }
}
```

---

### 6. View Submitted Applications
- **Endpoint:** `GET /api/jobs/my-applications`
- **Access:** Private (Requires JWT Token)

**Sample Response (`200 OK`):**
```json
[
  {
    "_id": "675023c3b9c8d2001234aaaa",
    "user": "675021a1b9c8d20012345678",
    "job": {
      "_id": "675022b2b9c8d20012349999",
      "title": "Node.js Backend Developer",
      "company": "Potenz Technology",
      "location": "Remote / Hybrid",
      "salary": "6 - 10 LPA"
    },
    "resume": "uploads/675021a1b9c8d20012345678-1733300000000.pdf",
    "status": "Applied",
    "createdAt": "2026-12-04T08:10:00.000Z"
  }
]
```

---

## Postman Collection
Import `Job_Portal_API.postman_collection.json` (included in the root directory) into Postman to test all endpoints directly. Update the `baseUrl` collection variable to switch between `http://localhost:5000` and the live Render URL.