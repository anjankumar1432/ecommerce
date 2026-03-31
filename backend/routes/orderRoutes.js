// backend/routes/orderRoutes.js
const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email, fullname, address, items, totalAmount, paymentMethod, paymentStatus } = req.body;
    
    const missingFields = [];
    if (!email) missingFields.push("email");
    if (!fullname) missingFields.push("fullname");
    if (!address) missingFields.push("address");
    if (!items || items.length === 0) missingFields.push("items");
    if (!totalAmount) missingFields.push("totalAmount");
    if (!paymentMethod) missingFields.push("paymentMethod");

    if (missingFields.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Missing required order details: ${missingFields.join(", ")}` 
      });
    }

    const order = await Order.create({
      email,
      fullname,
      address,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentStatus || "Pending",
      status: "Processing"
    });

    res.json({ success: true, order });
  } catch (err) {
    console.error("Order Creation Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

router.get("/user/:email", async (req, res) => {
  try {
    const orders = await Order.find({ email: req.params.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching user orders" });
  }
});

router.get("/", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;