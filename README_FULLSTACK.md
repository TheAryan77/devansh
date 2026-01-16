# DevNash Demo - Full Stack Application

A complete full-stack application with Express backend and React frontend for student marks management system.

## 🎯 Features

### Backend (Express)
- ✅ User Authentication (Sign Up / Sign In)
- ✅ JWT-based authorization
- ✅ Password hashing with bcryptjs
- ✅ CRUD operations for marks management
- ✅ MongoDB Atlas integration
- ✅ Protected API routes

### Frontend (React)
- ✅ User Sign Up and Sign In pages
- ✅ Protected routes with authentication
- ✅ Dashboard with statistics
- ✅ Add marks for subjects
- ✅ View all marks in a table
- ✅ Delete marks functionality
- ✅ Responsive design

## 📁 Project Structure

```
devnashdemo/
├── backend/
│   ├── db/
│   │   └── connection.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Marks.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── marks.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── SignUp.js
    │   │   ├── SignIn.js
    │   │   ├── Dashboard.js
    │   │   ├── AddMarks.js
    │   │   ├── MarksList.js
    │   │   ├── Navbar.js
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. **Configure MongoDB Atlas:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string
   - Update `.env` file

2. **Update `.env` file:**
```env
PORT=3001
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/devnashdemo?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
```

3. **Install dependencies and start backend:**
```bash
# From root directory
npm install
npm start
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. **Install dependencies and start frontend:**
```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

## 🔧 API Endpoints

### Authentication (Public)
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user

### Marks Management (Protected)
- `POST /api/marks` - Add new marks
- `GET /api/marks` - Get all marks for user
- `GET /api/marks/:id` - Get specific marks
- `PUT /api/marks/:id` - Update marks
- `DELETE /api/marks/:id` - Delete marks

## 🎨 Frontend Routes

- `/` - Redirects to sign in
- `/signup` - User registration
- `/signin` - User login
- `/dashboard` - Protected dashboard (requires authentication)

## 💻 Usage Flow

1. **Sign Up**: Create a new account with name, email, and password
2. **Sign In**: Login with your credentials
3. **Dashboard**: View your statistics and marks
4. **Add Marks**: Fill in subject details and marks
5. **View Marks**: See all your marks in a table with percentages
6. **Delete Marks**: Remove marks entries as needed
7. **Logout**: Sign out of your account

## 🛡️ Security Features

- Password hashing using bcryptjs (10 salt rounds)
- JWT tokens with 7-day expiration
- Protected routes requiring valid tokens
- Email validation and unique constraints
- Password minimum length (6 characters)
- CORS enabled for frontend-backend communication

## 🔌 Ports

- **Backend**: Port 3001
- **Frontend**: Port 3000

## 📦 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- cors

### Frontend
- React 18
- React Router v6
- Axios
- Context API
- CSS3

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Check MongoDB Atlas connection string in `.env`
- Ensure IP is whitelisted in MongoDB Atlas
- Verify database user credentials

**JWT Token Invalid:**
- Token expires after 7 days - sign in again
- Ensure "Bearer " prefix in Authorization header

### Frontend Issues

**Cannot connect to backend:**
- Ensure backend is running on port 3001
- Check if proxy is set in `frontend/package.json`
- Verify API_URL in `frontend/src/services/api.js`

**Authentication not working:**
- Clear localStorage and try again
- Check browser console for errors
- Verify token is being sent in requests

## 📝 Testing the Application

### Using the Application:
1. Start backend: `npm start`
2. Start frontend: `cd frontend && npm start`
3. Open browser to `http://localhost:3000`
4. Sign up with test credentials
5. Add some marks
6. Test the dashboard features

### Using cURL (Backend Only):
See `API_TESTING.md` for detailed cURL examples

## 🔄 Development

### Backend Development
```bash
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm start  # React hot reload enabled by default
```

## 📄 License

ISC

## 👨‍💻 Author

DevNash Demo Project

---

## 🎯 Next Steps / Future Enhancements

- [ ] Add edit functionality for marks
- [ ] Add user profile page
- [ ] Add password reset functionality
- [ ] Add data visualization (charts)
- [ ] Add export to PDF/CSV
- [ ] Add filtering and sorting
- [ ] Add pagination for marks list
- [ ] Add email verification
- [ ] Add more detailed statistics
