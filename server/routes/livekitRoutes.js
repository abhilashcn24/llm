// server/routes/livekitRoutes.js
import express from "express";
import dotenv from "dotenv";
import { AccessToken } from "livekit-server-sdk"; // ✅ correct ESM import

dotenv.config();
const router = express.Router();

router.get("/token", async (req, res) => {
  try {
    const { room, username } = req.query;

    if (!room || !username) {
      return res.status(400).json({ error: "Missing room or username" });
    }

    // ✅ Create access token
    const token = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      { identity: username }
    );

    token.addGrant({
      room,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
    });

    // ✅ Convert to JWT string
    const jwt = await token.toJwt();

    console.log("✅ LiveKit token created for:", username);

    
    res.json({ token: jwt });
  } catch (error) {
    console.error("❌ LiveKit token error:", error);
    res.status(500).json({ error: "Failed to generate token" });
  }
});

export default router;

