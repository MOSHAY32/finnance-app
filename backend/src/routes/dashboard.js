import express from "express";
import Report from "../models/report.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.get("/", requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });

    // מחזירים מיד default data
    const defaultData = {
      totalBalance: 0,
      monthIncome: 0,
      monthExpenses: 0,
      monthName: "",
      categories: [
        { name: "Rent", spent: 0, budget: 0 },
        { name: "Groceries", spent: 0, budget: 0 },
        { name: "Transport", spent: 0, budget: 0 },
        { name: "Fun", spent: 0, budget: 0 },
        { name: "Health", spent: 0, budget: 0 },
      ],
      donutSegments: [
        { label: "Home", value: 0, color: "#60a5fa" },
        { label: "Food", value: 0, color: "#34d399" },
        { label: "Transport", value: 0, color: "#fbbf24" },
        { label: "Health", value: 0, color: "#f472b6" },
        { label: "Fun", value: 0, color: "#a855f7" },
      ],
      trend: [],
    };

    // מייד שולח ל־Frontend
    res.json(defaultData);

    // ואז מנסה לשלוף את הדוח האחרון (לא מחזיר כבר ל־res)
    const latestReport = await Report.findOne({ userId }).sort({ createdAt: -1 });
    if (latestReport) {
      console.log("Latest report fetched:", latestReport.month);
    }
  } catch (err) {
    console.error("Error fetching dashboard data:", err);
  }
});

export default router;