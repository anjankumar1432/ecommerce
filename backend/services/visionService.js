// backend/services/visionService.js
const vision = require("@google-cloud/vision");
const path = require("path");

// Initialize Vision client – uses GOOGLE_APPLICATION_CREDENTIALS env var
const client = new vision.ImageAnnotatorClient(
  process.env.GOOGLE_APPLICATION_CREDENTIALS
    ? { keyFilename: path.resolve(process.env.GOOGLE_APPLICATION_CREDENTIALS) }
    : {} // will use Application Default Credentials if no key file specified
);

/**
 * Extract labels from an image buffer using Google Vision API.
 * @param {Buffer} imageBuffer - Raw image bytes from Multer memory storage
 * @returns {Promise<string[]>} Array of lowercase label strings
 */
async function extractLabels(imageBuffer) {
  try {
    const [result] = await client.labelDetection({
      image: { content: imageBuffer },
    });

    const labels = result.labelAnnotations || [];

    // Filter labels with score >= 0.6 and return their descriptions
    return labels
      .filter((label) => label.score >= 0.6)
      .map((label) => label.description.toLowerCase().trim());
  } catch (error) {
    console.error("[VisionService] Error calling Vision API:", error.message);
    throw new Error(`Vision API failed: ${error.message}`);
  }
}

module.exports = { extractLabels };
