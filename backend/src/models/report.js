import mongoose from "mongoose";

const lineItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  category: { type: String, default: "" },
  amount: { type: Number, default: 0 },
});

const reportSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  month: { type: String, required: true },
  notes: { type: String, default: "" },
  expenseNotes: { type: String, default: "" },
  incomeRows: [lineItemSchema],
  expenseRows: [lineItemSchema],
  totalIncome: { type: Number, default: 0 },
  totalExpenses: { type: Number, default: 0 },
  balance: { type: Number, default: 0 },
}, { timestamps: true });

const Report = mongoose.model("Report", reportSchema);

export default Report;