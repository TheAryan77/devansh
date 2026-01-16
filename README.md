# DevNash Demo - Express Backend

A complete Express.js backend with user authentication and marks management system connected to MongoDB Atlas.

## Features

- ✅ User Authentication (Sign Up / Sign In)
- ✅ JWT-based authorization
- ✅ Password hashing with bcryptjs
- ✅ CRUD operations for marks management
- ✅ MongoDB Atlas integration
- ✅ Protected routes

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure MongoDB Atlas:
   - Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
   - Create a new cluster
   - Get your connection string
   - Update the `.env` file with your MongoDB URI

3. Update `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/devnashdemo?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
```

## Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes

#### Sign Up
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Sign In
```http
POST /api/auth/signin
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Marks Routes (Protected - Requires JWT Token)

#### Add Marks
```http
POST /api/marks
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "subject": "Mathematics",
  "marks": 85,
  "totalMarks": 100,
  "examDate": "2026-01-15",
  "remarks": "Good performance"
}
```

#### Get All Marks
```http
GET /api/marks
Authorization: Bearer <your_jwt_token>
```

#### Get Specific Marks
```http
GET /api/marks/:id
Authorization: Bearer <your_jwt_token>
```

#### Update Marks
```http
PUT /api/marks/:id
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "marks": 90,
  "remarks": "Excellent improvement"
}
```

#### Delete Marks
```http
DELETE /api/marks/:id
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
devnashdemo/
├── db/
│   └── connection.js      # MongoDB connection
├── middleware/
│   └── auth.js            # JWT authentication middleware
├── models/
│   ├── User.js            # User schema
│   └── Marks.js           # Marks schema
├── routes/
│   ├── auth.js            # Authentication routes
│   └── marks.js           # Marks management routes
├── .env                   # Environment variables
├── .gitignore
├── package.json
├── server.js              # Entry point
└── README.md
```

## Testing with Postman or cURL

### Example: Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example: Sign In
```bash
curl -X POST http://localhost:5000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example: Add Marks (use token from sign in)
```bash
curl -X POST http://localhost:5000/api/marks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "subject": "Mathematics",
    "marks": 85,
    "totalMarks": 100
  }'
```

### Example: Get All Marks
```bash
curl -X GET http://localhost:5000/api/marks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Security Features

- Passwords are hashed using bcryptjs before storing
- JWT tokens expire after 7 days
- Protected routes require valid JWT tokens
- Email validation and unique constraint
- Password minimum length requirement (6 characters)

## MongoDB Atlas Setup Steps

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (M0 free tier)
4. Click "Connect" on your cluster
5. Add your current IP address to the whitelist (or use 0.0.0.0/0 for development)
6. Create a database user with username and password
7. Choose "Connect your application"
8. Copy the connection string
9. Replace `<password>` with your database user password
10. Replace `<dbname>` with `devnashdemo` or your preferred database name

## License

ISC
