import Mood from "../models/Mood.js";
import User from "../models/User.js";

// ✅ Save Mood Entry
export const saveMood = async (req, res) => {
  try {
    const { userEmail, mood, emoji, note } = req.body;

    // Validate required fields
    if (!userEmail || !mood || !emoji) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if user exists
    const user = await User.findOne({ email: userEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Create and save new mood entry
    const newMood = new Mood({
      userEmail,
      mood,
      emoji,
      note,
      date: new Date(),
    });

    await newMood.save();

    res.status(200).json({
      message: "Mood saved successfully!",
      mood: newMood,
    });
  } catch (err) {
    console.error("🔥 Mood Save Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Fetch Mood History
export const getMoods = async (req, res) => {
  try {
    const { userEmail } = req.query;

    if (!userEmail) {
      return res.status(400).json({ message: "User email is required" });
    }

    const moods = await Mood.find({ userEmail }).sort({ date: -1 });

    res.status(200).json({ moods });
  } catch (err) {
    console.error("🔥 Get Moods Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
