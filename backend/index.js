require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Health check route
app.get("/health", (_req, res) => {
  return res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});

// User routes
app.use("/api/users", userRoutes);

// 404 handler for unknown routes
app.use((_req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error-handling middleware (must be registered last)
app.use(errorMiddleware);

// Connect to MongoDB and start the server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
