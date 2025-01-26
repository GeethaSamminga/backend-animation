const express = require("express");
const {
  addAnimation,
  getAnimations,
  getAnimationsByCategory,
  getAnimationById,
  updateAnimation,
  deleteAnimation,
} = require("../controllers/galleryController");

const router = express.Router();

// Add a new animation
router.post("/add", addAnimation);

// Get all animations
router.get("/", getAnimations);

// Get animations by category
router.get("/category/:category", getAnimationsByCategory);

// Get a single animation by ID
router.get("/:id", getAnimationById);

// Update an animation
router.put("/:id", updateAnimation);

// Delete an animation
router.delete("/:id", deleteAnimation);

module.exports = router;
