const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

const secretKey = process.env.TOKEN_SECRET;

// MongoDB connect (no server start here)
const connectDB = async () => {
  try {
    if (!process.env.DB_URL) {
      throw new Error("Database URL is not defined in environment variables");
    }
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

// Route handling
app.get("/", (req, res) => {
  res.send("Welcome to my Express server!");
});

app.get("/about", (req, res) => {
  res.send("This is the About Page");
});

// Custom 404 error handler for unrecognized routes
app.use((req, res) => {
  res.status(404).send("Route not found");
});

// Connect to database (no server start)
connectDB();

module.exports = app;
