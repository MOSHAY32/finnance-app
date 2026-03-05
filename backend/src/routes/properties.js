// src/routes/properties.js
import express from "express";
import { createProperty, getProperties } from "../controllers/propertiesController.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.post("/", requireAuth(), createProperty);
router.get("/", requireAuth(), getProperties);

export default router;