import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ✅ Register User
export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    // Hash password securely
    const hashed = await bcrypt.hash(password, 10);

    // Save user in database
    const user = await User.create({ email, password: hashed });

    // Send success response
    res.status(200).json({
      message: "User registered successfully!",
      email: user.email,
    });
  } catch (err) {
    // Log detailed error to console
    console.error("🔥 Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Send success response
    res.status(200).json({
      message: "Login successful!",
      email: user.email,
      token,
    });
  } catch (err) {
    console.error("🔥 Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
