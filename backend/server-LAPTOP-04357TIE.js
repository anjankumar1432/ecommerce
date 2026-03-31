const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* ===============================
   Middleware
================================ */
app.use(cors());
app.use(express.json());

/* ===============================
   MongoDB Connection
================================ */
mongoose.connect("mongodb://127.0.0.1:27017/registerDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

/* ===============================
   USER SCHEMA (Register)
================================ */
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", userSchema);

/* ===============================
   CONTACT SCHEMA
================================ */
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model("Contact", contactSchema);

/* ===============================
   Routes
================================ */

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Register API
app.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User registered successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving user" });
  }
});

// Contact API
app.post("/contact", async (req, res) => {
  try {
    const message = new Contact(req.body);
    await message.save();
    res.json({ message: "Contact message saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving contact message" });
  }
});

/* ===============================
   Server
================================ */
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
