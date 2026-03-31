// backend/controllers/visualSearchController.js
const { extractLabels } = require("../services/visionService");
const Product = require("../models/Product");

/**
 * POST /api/visual-search
 * Accepts an uploaded image, extracts labels via Google Vision API,
 * and returns matching products from MongoDB.
 */
async function visualSearch(req, res) {
  try {
    // --- 1. Validate file ---
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image uploaded." });
    }

    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedMimeTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file type. Please upload a JPEG, PNG, WEBP, or GIF image.",
      });
    }

    // --- 2. Extract labels from image ---
    let labels = [];
    try {
      labels = await extractLabels(req.file.buffer);
    } catch (visionError) {
      return res.status(502).json({
        success: false,
        message: "AI image analysis failed: " + visionError.message,
      });
    }

    if (!labels.length) {
      return res.json({ success: true, labels: [], products: [] });
    }

    // --- 3. Search MongoDB with text index ---
    const searchQuery = labels.join(" ");
    let products = [];

    try {
      products = await Product.find(
        { $text: { $search: searchQuery } },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .limit(20)
        .lean();
    } catch (textIndexError) {
      // Text index might not be ready yet – fall back to regex on name
      console.warn("[VisualSearch] Text index not ready, falling back to regex:", textIndexError.message);
    }

    // --- 4. Regex fallback if text search returns no results ---
    if (!products.length) {
      const regexPatterns = labels.map((label) => new RegExp(label, "i"));
      products = await Product.find({
        $or: [
          { name: { $in: regexPatterns } },
          { description: { $in: regexPatterns } },
          { tags: { $in: regexPatterns } },
          { category: { $in: regexPatterns } },
        ],
      })
        .limit(20)
        .lean();
    }

    // --- 5. Return results ---
    return res.json({
      success: true,
      labels,
      products,
      searchQuery,
      totalFound: products.length,
    });
  } catch (error) {
    console.error("[VisualSearch] Unexpected error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error: " + error.message,
    });
  }
}

module.exports = { visualSearch };
