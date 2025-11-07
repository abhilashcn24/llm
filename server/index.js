// server/index.js

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// 🧠 Import route files
import authRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import connectRoutes from "./routes/connectRoutes.js";
import livekitRoutes from "./routes/livekitRoutes.js"; // ✅ LiveKit integration

dotenv.config();

const app = express();

// ✅ CORS setup — supports local dev + production frontend
const allowedOrigins = [
  "http://localhost:5173", // your Vite dev server
  "http://localhost:8080", // optional alternate local port
  process.env.FRONTEND_URL, // your deployed frontend, e.g. https://serenity-app.vercel.app
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn("🚫 Blocked CORS request from:", origin);
        callback(new Error("CORS not allowed for this origin"));
      }
    },
    credentials: true,
  })
);

// ✅ Middleware
app.use(express.json());

// ✅ Main API Routes
app.use("/api/auth", authRoutes);
app.use("/api/moods", moodRoutes);
app.use("/api/connect", connectRoutes);
app.use("/api/livekit", livekitRoutes); // 🎤 AI Voice Therapist (LiveKit)

// ✅ Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    message: "✅ Serenity API and LiveKit Server are running fine!",
  });
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "🚫 Route not found" });
});

// ✅ Global Error Handler
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ message: "Server error" });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
