const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors()); // Kwemerera React kuvugana na Backend nta nkomyi
app.use(express.json()); // Guhindura data zose zije nka JSON baziye muri Axios

// Map endpoints zose uhujije na folder ya routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/cars', require('./routes/carRoutes'));
app.use('/api/parking', require('./routes/parkingRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 REST API yuzuye neza irakora kuri Port ${PORT}`));