import Asset from "../models/Property.js";
import mongoose from "mongoose";


export const createAsset = async (req, res) => {
  try {
    const asset = new Asset({
      userId: req.auth.userId,
      name: req.body.name,
      value: req.body.valueILS || 0
    });
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAssets = async (req, res) => {
  try {
    const assets = await Asset.find({ userId: req.auth.userId });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateAsset = async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await Asset.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Asset not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const deleteAsset = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Asset.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Asset not found" });
    }
    res.status(200).json({ message: "Asset deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};