# Quick Start Guide

## Running the Application

### Terminal 1 - Backend (Port 3001)
```bash
cd "/Users/aryanmahendru/Developer/PORTFOLIO PROJECTS/devnashdemo"
npm start
```
✅ Backend will run on: **http://localhost:3001**

### Terminal 2 - Frontend (Port 5173)
```bash
cd "/Users/aryanmahendru/Developer/PORTFOLIO PROJECTS/devnashdemo/frontend"
npm start
```
✅ Frontend will run on: **http://localhost:5173**

## Access the Application
Open your browser and navigate to: **http://localhost:5173**

## Configuration Summary

### Ports
- **Frontend**: 5173
- **Backend**: 3001

### CORS Configuration
Backend is configured to accept requests from:
- http://localhost:5173 (production frontend port)
- http://localhost:3000 (fallback port)

### API Endpoint
Frontend makes API calls to: **http://localhost:3001/api**

## Test the Integration

1. Start both backend and frontend
2. Open http://localhost:5173
3. Sign up with a new account
4. Add some marks
5. Verify data is saved in MongoDB Atlas

All set! 🚀
