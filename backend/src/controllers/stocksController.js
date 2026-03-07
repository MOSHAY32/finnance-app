// src/controllers/stocksController.js
import Stock from "../models/Stock.js";

export const createStock = async (req, res) => {
  try {
    const stock = new Stock({
      ...req.body,
      userId: req.auth.userId, 
        });
    await stock.save();
    res.status(201).json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getStocks = async (req, res) => {
  try {
    const stocks = await Stock.find({ userId: req.auth.userId });
    res.json(stocks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteStock = async (req, res) => {
  try {
    const { id } = req.params;
    await Stock.deleteOne({ _id: id, userId: req.auth.userId });
    res.status(200).json({ message: "Stock deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};