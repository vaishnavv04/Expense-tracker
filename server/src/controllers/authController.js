import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "username and password required" });
    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: "username taken" });
    const user = await User.create({ username, password });
    const token = sign(user._id.toString());
    res.status(201).json({ token, username: user.username });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: "invalid credentials" });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: "invalid credentials" });
    const token = sign(user._id.toString());
    res.json({ token, username: user.username });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
