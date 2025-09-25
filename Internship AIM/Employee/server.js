const mongoose = require("mongoose");
const express = require("express");
const app = express();

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/EmployeeDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

app.use(express.json());

// Import routes
const employeeRoutes = require('./routes/routes'); // adjust path

// Use routes
app.use('/api', employeeRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

