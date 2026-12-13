import express from "express";
import {
  getMyResumes,
  getResumeBySlug,
  createResume,
  updateResume,
  deleteResume,
  cloneResume,
} from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/public/:slug", getResumeBySlug);
router.get("/", protect, getMyResumes);
router.post("/", protect, createResume);
router.put("/:slug", protect, updateResume);
router.delete("/:id", protect, deleteResume);
router.post("/clone/:slug", protect, cloneResume);

export default router;
