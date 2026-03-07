// src/routes/stocks.js
import express from "express";
import { createStock, getStocks,deleteStock } from "../controllers/stocksController.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.post("/", requireAuth(), createStock);
router.get("/", requireAuth(), getStocks);
router.delete("/:id", requireAuth(), deleteStock);

export default router;