// ==========================================
// NoteSphere Backend Server
// ==========================================

// Import Required Packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const noteRoutes = require("./routes/noteRoutes");
const authRoutes = require("./routes/authRoutes");

const connectDB = require("./config/db");

// Create Express App
const app = express();

// ==========================================
// Middleware
// ==========================================

// Allow communication between frontend and backend
app.use(cors());

// Accept JSON data
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// ==========================================
// Home Route
// ==========================================

app.get("/", (req, res) => {
  res.send("🚀 Welcome to NoteSphere Backend!");
});

// ==========================================
// Server Configuration
// ==========================================

const PORT = process.env.PORT || 5000;

connectDB();

// ==========================================
// Start Server
// ==========================================

app.listen(PORT, () => {
  console.log("=====================================");
  console.log("🚀 NoteSphere Server Started");
  console.log(`🌐 Running at: http://localhost:${PORT}`);
  console.log("=====================================");
});
