// src/controllers/propertiesController.js
import Property from "../models/Property.js";

export const createProperty = async (req, res) => {
  try {
    const property = new Property({ ...req.body, userId: req.auth.userId });
    await property.save();
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProperties = async (req, res) => {
  try {
    const properties = await Property.find({ userId: req.auth.userId });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};