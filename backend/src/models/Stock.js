import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  name: { type: String, required: true },
  valueUSD: { type: Number, default: 0 },
  valueILS: { type: Number, default: 0 },
  trend: { type: String, enum: ['up', 'down', 'neutral'], default: 'neutral' },
  userId: { type: String, required: true }, // מזהה המשתמש
}, { timestamps: true });

export default mongoose.model("Stock", stockSchema);