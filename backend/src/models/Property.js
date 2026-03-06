import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  value: {
    type: Number,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

export default mongoose.model("Asset", assetSchema);