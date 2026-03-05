// src/models/Property.js
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: String,
  valueILS: Number,
  valueUSD: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Property", propertySchema);