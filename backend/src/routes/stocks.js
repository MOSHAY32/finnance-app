// src/routes/stocks.js
import express from "express";
import { createStock, getStocks } from "../controllers/stocksController.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.post("/", requireAuth(), createStock);
router.get("/", requireAuth(), getStocks);

export default router;