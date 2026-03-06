// src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./db.js";

import reportsRoutes from "./routes/report.js";
import propertiesRoutes from "./routes/properties.js";
import stocksRoutes from "./routes/stocks.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();

const app = express();

// 👇 הגדרת CORS עם cookies
app.use(cors({
  origin: "http://localhost:3000", // הפורט של React
  credentials: true,
}));

app.use(express.json());
app.use(clerkMiddleware());

// Route registration
app.use("/api/report", reportsRoutes);
app.use("/api/properties", propertiesRoutes);
app.use("/api/stocks", stocksRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Test endpoint
app.get("/", (req, res) => res.send("Backend is running 🚀"));

// מחכה לחיבור MongoDB לפני שמרימים את השרת
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
  } catch (err) {
    console.error("Server failed to start:", err);
  }
}

startServer();