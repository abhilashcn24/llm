import mongoose from "mongoose";

const inviteSchema = new mongoose.Schema({
  fromEmail: { type: String, required: true },
  toEmail: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "accepted", "declined"],
    default: "pending",
  },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Invite", inviteSchema);
