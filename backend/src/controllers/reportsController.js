// src/controllers/reportsController.js
import MonthlyReport from "../models/MonthlyReport.js";

export const createReport = async (req, res) => {
  try {
    const report = new MonthlyReport({ ...req.body, userId: req.auth.userId });
    await report.save();
    res.status(201).json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getReports = async (req, res) => {
  try {
    const reports = await MonthlyReport.find({ userId: req.auth.userId });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};