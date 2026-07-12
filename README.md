# Portfolio Backend

A secure REST API built with **Node.js**, **Express.js**, and **MongoDB** to manage portfolio content. It supports project management, about section management, and JWT-based authentication using Access & Refresh Tokens.

---

## Features

- JWT Authentication
  - Access Token
  - Refresh Token
- Secure Admin Login
- CRUD Operations for Projects
- About Section API
- Protected Routes
- Password Hashing using bcrypt
- HTTP-only Refresh Token Cookies
- MongoDB with Mongoose
- Helmet for Security
- Morgan for Logging
- CORS Support
- Error Handling Middleware

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Helmet
- Morgan
- Cookie Parser
- CORS

---

## Folder Structure

```
src
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── projectController.js
│   └── aboutController.js
│
├── middleware
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models
│   ├── Admin.js
│   ├── Project.js
│   └── About.js
│
├── routes
│   ├── authRoutes.js
│   ├── projectRoutes.js
│   └── aboutRoutes.js
│
├── scripts
│   ├── seedAdmin.js
│   └── seedAbout.js
│
├── utils
│   └── generateTokens.js
│
├── app.js
└── server.js
```

---

## Installation

Clone the repository

```bash
git clone <your-repository-url>
```

Move into the project

```bash
cd Portfolio-API-Backend
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5001
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

ADMIN_USERNAME=Khushi
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=ChangeMe123!

ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret

ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
```

---

## Seed Database

Create the admin account

```bash
node src/scripts/seedAdmin.js
```

Create the About document

```bash
node src/scripts/seedAbout.js
```

---

## Run the Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# API Endpoints

## Health Check

| Method | Endpoint |
|---------|----------|
| GET | `/` |

---

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/auth/login` |
| POST | `/auth/refresh` |
| POST | `/auth/logout` |

---

## Projects

| Method | Endpoint |
|---------|----------|
| GET | `/projects` |
| GET | `/projects/:id` |
| POST | `/projects` |
| PUT | `/projects/:id` |
| DELETE | `/projects/:id` |

> POST, PUT and DELETE require authentication.

---

## About

| Method | Endpoint |
|---------|----------|
| GET | `/about` |
| PUT | `/about` |

> PUT requires authentication.

---

## Authentication

Protected endpoints require the following header:

```
Authorization: Bearer <access_token>
```

Refresh tokens are stored securely as **HTTP-only cookies**.

---

## Project Model

```json
{
  "title": "Portfolio CMS",
  "description": "Backend Portfolio API",
  "techStack": [
    "Node.js",
    "Express",
    "MongoDB"
  ],
  "liveUrl": "https://example.com",
  "repoUrl": "https://github.com/username/project"
}
```

---

## About Model

```json
{
  "name": "Khushi",
  "role": "Backend Developer",
  "bio": "Computer Science student passionate about Backend Engineering.",
  "skills": [
    "Node.js",
    "Express",
    "MongoDB",
    "JavaScript"
  ],
  "github": "https://github.com/Khushi78955",
  "linkedin": "https://linkedin.com/in/your-profile",
  "portfolio": "",
  "email": "admin@portfolio.com",
  "location": "India"
}
```

---

## Security Features

- Passwords hashed using bcrypt
- JWT Access & Refresh Tokens
- HTTP-only Cookies
- Helmet Security Middleware
- Protected Routes
- CORS Configuration

---

## Author

**Khushi**
