// src/models/MonthlyReport.js
import mongoose from "mongoose";

const incomeSchema = new mongoose.Schema({
  category: String,
  amount: Number,
  note: String
});

const expenseSchema = new mongoose.Schema({
  category: String,
  amount: Number,
  note: String,
  type: { type: String, enum: ["fixed", "variable"], default: "variable" }
});

const monthlyReportSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  month: String,
  year: Number,
  incomes: [incomeSchema],
  expenses: [expenseSchema],
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("MonthlyReport", monthlyReportSchema);