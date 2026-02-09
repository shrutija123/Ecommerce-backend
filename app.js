require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/database');

const app = express();

/* ========================
   Database Connection
======================== */
connectDB();

/* ========================
   Middlewares
======================== */
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

/* ========================
   Routes
======================== */
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

/* ========================
   Server Start
======================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
