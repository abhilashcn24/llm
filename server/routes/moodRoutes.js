import express from "express";
import { saveMood, getMoods } from "../controllers/moodController.js";

const router = express.Router();

// POST -> Save mood
router.post("/save", saveMood);

// GET -> Fetch all moods for a user
router.get("/history", getMoods);

export default router;
