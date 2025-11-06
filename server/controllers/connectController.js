import Invite from "../models/Invite.js";

// ✅ Send a new invite
export const sendInvite = async (req, res) => {
  try {
    const { fromEmail, toEmail } = req.body;

    if (!fromEmail || !toEmail)
      return res.status(400).json({ message: "Both emails are required" });

    if (fromEmail === toEmail)
      return res.status(400).json({ message: "You cannot invite yourself" });

    const existing = await Invite.findOne({ fromEmail, toEmail });
    if (existing)
      return res.status(400).json({ message: "Invite already sent" });

    const invite = new Invite({ fromEmail, toEmail });
    await invite.save();

    res.status(200).json({ message: "Invite sent successfully!", invite });
  } catch (err) {
    console.error("🔥 Send Invite Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all invites (sent + received)
export const getInvites = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const invites = await Invite.find({
      $or: [{ fromEmail: email }, { toEmail: email }],
    }).sort({ date: -1 });

    res.status(200).json({ invites });
  } catch (err) {
    console.error("🔥 Get Invites Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Respond to an invite (accept / decline)
export const respondInvite = async (req, res) => {
  try {
    const { inviteId, action } = req.body;
    if (!inviteId || !action)
      return res.status(400).json({ message: "Missing required fields" });

    const invite = await Invite.findById(inviteId);
    if (!invite) return res.status(404).json({ message: "Invite not found" });

    invite.status = action === "accepted" ? "accepted" : "declined";
    await invite.save();

    res.status(200).json({ message: `Invite ${invite.status} successfully!` });
  } catch (err) {
    console.error("🔥 Respond Invite Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Fetch all accepted connections
export const getConnections = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const invites = await Invite.find({
      $or: [{ fromEmail: email }, { toEmail: email }],
      status: "accepted",
    });

    const connections = invites.map((inv) =>
      inv.fromEmail === email ? inv.toEmail : inv.fromEmail
    );

    res.status(200).json({ connections });
  } catch (err) {
    console.error("🔥 Get Connections Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
