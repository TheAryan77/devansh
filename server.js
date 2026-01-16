const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./db/connection');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/marks', require('./routes/marks'));

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to DevNash Demo API' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
