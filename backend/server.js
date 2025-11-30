require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB (don't block server startup if MongoDB fails)
connectDB().catch(err => {
  console.error('MongoDB connection failed, but server will continue:', err.message);
  console.log('Server will start, but database operations will fail until MongoDB is connected');
});

// CORS Middleware - MUST be first, allow all origins
app.use(cors({
  origin: '*', // Allow all origins
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/public', require('./routes/public'));

// Health check
app.get('/', (req, res) => {
    res.json({ message: "AI Website Builder API is running!" });
});

const PORT = process.env.PORT || 5200;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
    console.log(`📡 CORS enabled for all origins`);
    console.log(`🔗 Health check: http://localhost:${PORT}/`);
});
