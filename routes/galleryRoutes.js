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

router.post("/add", addAnimation);

router.get("/", getAnimations);

router.get("/category/:category", getAnimationsByCategory);

router.get("/:id", getAnimationById);

router.put("/:id", updateAnimation);

router.delete("/:id", deleteAnimation);

module.exports = router;
