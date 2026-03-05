import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  name: String,
  value: Number,
});

export default mongoose.model("Stock", stockSchema);