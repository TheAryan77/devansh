# API Testing Guide

## Quick Test Commands

### 1. Start the Server
```bash
npm run dev
```

### 2. Test Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123"
  }'
```

Expected Response:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

### 3. Test Sign In
```bash
curl -X POST http://localhost:5000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

### 4. Add Marks (Replace TOKEN with actual token from sign in)
```bash
curl -X POST http://localhost:5000/api/marks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "subject": "Mathematics",
    "marks": 85,
    "totalMarks": 100,
    "remarks": "Great score!"
  }'
```

### 5. Get All Marks (Replace TOKEN with actual token)
```bash
curl -X GET http://localhost:5000/api/marks \
  -H "Authorization: Bearer TOKEN"
```

### 6. Update Marks (Replace TOKEN and MARKS_ID)
```bash
curl -X PUT http://localhost:5000/api/marks/MARKS_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "marks": 95,
    "remarks": "Excellent improvement!"
  }'
```

### 7. Delete Marks (Replace TOKEN and MARKS_ID)
```bash
curl -X DELETE http://localhost:5000/api/marks/MARKS_ID \
  -H "Authorization: Bearer TOKEN"
```

## Testing Flow

1. **Sign Up** a new user
2. Copy the **token** from the response
3. Use the token in **Authorization header** for all marks routes
4. **Add marks** for different subjects
5. **View all marks** to see your entries
6. **Update** marks as needed
7. **Delete** marks if required

## Common Issues

### MongoDB Connection Error
- Make sure you've updated `.env` with your MongoDB Atlas URI
- Check if your IP is whitelisted in MongoDB Atlas
- Verify username and password in connection string

### JWT Token Invalid
- Token expires after 7 days
- Make sure to include "Bearer " before the token
- Sign in again to get a new token

### User Already Exists
- Use a different email address
- Or use sign in instead of sign up
