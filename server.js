require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Mount book routes under /api/books
app.use('/api/books', bookRoutes);

// Simple health check route
app.get('/', (req, res) => {
  res.send("Mugisha's Book Store API is running");
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mugisha_bookstore';

// Connect to MongoDB, then start the server only if the connection succeeds
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
