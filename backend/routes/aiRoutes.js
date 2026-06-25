import express from "express";
import { generateBlogWithAI } from "../controllers/aiController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post(
  "/generate-blog",
  protect,
  adminOnly,
  generateBlogWithAI
);

export default router;