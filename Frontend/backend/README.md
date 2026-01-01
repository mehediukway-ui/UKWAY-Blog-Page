# UKWAY Backend API

Express.js backend with MongoDB for the UKWAY frontend application.

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Make sure MongoDB is running locally or update MONGODB_URI in .env

3. Start the server:
```bash
npm run dev
```

The API will be available at http://localhost:4000/api

## API Endpoints

### Universities
- GET /api/university/all - Get all universities
- POST /api/university/add-university - Add new university
- PATCH /api/university/:id - Update university
- DELETE /api/university/:id - Delete university
- POST /api/university/review/:universityId - Add review to university

### Auth
- POST /api/auth/login - User login
- POST /api/auth/register - User registration

### Blog
- GET /api/blog/all - Get all blogs
- POST /api/blog/add - Add new blog

## Environment Variables

- PORT: Server port (default 4000)
- MONGODB_URI: MongoDB connection string
- JWT_SECRET: Secret for JWT tokens