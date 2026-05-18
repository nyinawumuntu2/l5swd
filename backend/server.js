require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Database Connection
connectDB();

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/slots', require('./routes/slots'));
app.use('/api/cars', require('./routes/cars'));
app.use('/api/records', require('./routes/records'));
app.use('/api/payments', require('./routes/payments'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌍 Server running smoothly on port ${PORT}`));