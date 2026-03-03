import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
// import { clerkMiddleware, requireAuth } from "@clerk/express"; // ❌ אל תייבא את middleware

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ אין clerkMiddleware ב-backend, רק routes מוגנים עם requireAuth (אם אתה רוצה)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => res.send("Backend is running 🚀"));

// לדוגמא, אם אתה רוצה route מוגן:
// app.get("/api/protected", requireAuth(), (req, res) => {
//   res.json({ message: "Authenticated!", userId: req.auth.userId });
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));