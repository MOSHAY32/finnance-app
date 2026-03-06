// routes/report.js
import express from "express";
import Report from "../models/report.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

/**
 * POST /api/report
 * יצירת או עדכון דוח חודשי
 */
router.post("/", requireAuth(), async (req, res) => {
  try {
    // משתמש מחובר מה-session של Clerk
    const auth = req.auth();
    const userId = auth?.userId;

    if (!userId) return res.status(401).json({ message: "User not authenticated" });

    const {
      month,
      notes,
      expenseNotes,
      incomeRows,
      expenseRows,
      totalIncome,
      totalExpenses,
      balance,
    } = req.body;

    // מחפש דוח קיים לחודש הזה עבור המשתמש
    let report = await Report.findOne({ userId, month });

    if (report) {
      // אם קיים – עדכן את הדוח
      report.notes = notes;
      report.expenseNotes = expenseNotes;
      report.incomeRows = incomeRows;
      report.expenseRows = expenseRows;
      report.totalIncome = totalIncome;
      report.totalExpenses = totalExpenses;
      report.balance = balance;

      const updatedReport = await report.save();
      console.log("✅ Report updated:", updatedReport._id, "for user:", userId);
      return res.status(200).json(updatedReport);
    } else {
      // אם לא קיים – צור חדש
      const newReport = new Report({
        userId,
        month,
        notes,
        expenseNotes,
        incomeRows,
        expenseRows,
        totalIncome,
        totalExpenses,
        balance,
      });

      const savedReport = await newReport.save();
      console.log("✅ Report saved:", savedReport._id, "for user:", userId);
      return res.status(201).json(savedReport);
    }
  } catch (err) {
    console.error("❌ Error saving report:", err);
    res.status(500).json({ message: "Error saving report" });
  }
});

/**
 * GET /api/report/monthly
 * החזרת הדוח החודשי האחרון עבור המשתמש
 */
router.get("/monthly", requireAuth(), async (req, res) => {
  try {
    const auth = req.auth();
    const userId = auth?.userId;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });

    // מחפש את הדוח האחרון
    const latestReport = await Report.findOne({ userId }).sort({ createdAt: -1 });

    if (!latestReport) {
      // אין דוחות – מחזירים default data
      return res.json({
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
        incomeTrend: [0, 0, 0, 0, 0],
      });
    }

    const data = {
      totalBalance: latestReport.balance || 0,
      monthIncome: latestReport.totalIncome || 0,
      monthExpenses: latestReport.totalExpenses || 0,
      monthName: latestReport.month || "",
      categories: latestReport.expenseRows.map((r) => ({
        name: r.description,
        spent: r.amount,
        budget: r.amount,
      })),
      incomeTrend: latestReport.incomeRows.map((r) => r.amount) || [],
    };

    res.json(data);
  } catch (err) {
    console.error("❌ Error fetching dashboard data:", err);
    res.status(500).json({ message: "Error fetching dashboard data" });
  }
});

export default router;