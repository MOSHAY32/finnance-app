import express from "express";
import {
  createAsset,
  getAssets,
  updateAsset,
  deleteAsset
} from "../controllers/propertiesController.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.get("/", requireAuth(), getAssets);
router.post("/", requireAuth(), createAsset);
router.put("/:id", requireAuth(), updateAsset);
router.delete("/:id", requireAuth(), deleteAsset);
export default router;