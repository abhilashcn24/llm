import mongoose from "mongoose";

const moodSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },
  mood: {
    type: String,
    required: true,
  },
  emoji: {
    type: String, // ✅ store emoji like "😊"
    required: true,
  },
  note: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Mood", moodSchema);
