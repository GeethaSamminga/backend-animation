const Animation = require("../models/gallery");

// Add a new animation
const addAnimation = async (req, res) => {
  try {
    const { title, category, description, public_id, secure_url, techniques } =
      req.body;

    if (!title || !category || !description || !public_id || !secure_url) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }

    const newAnimation = new Animation({
      title,
      category,
      description,
      public_id,
      secure_url,
      techniques,
    });

    await newAnimation.save();

    res.status(201).json({
      message: "Animation added successfully",
      animation: newAnimation,
    });
  } catch (error) {
    console.error("Error adding animation:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// Get all animations
const getAnimations = async (req, res) => {
  try {
    const animations = await Animation.find();
    res.status(200).json(animations);
  } catch (error) {
    console.error("Error fetching animations:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// Get animations by category
const getAnimationsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const animations = await Animation.find({ category });

    if (animations.length === 0) {
      return res.status(404).json({ message: "No animations found" });
    }

    res.status(200).json(animations);
  } catch (error) {
    console.error("Error fetching animations:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// Get a single animation by ID
const getAnimationById = async (req, res) => {
  try {
    const { id } = req.params;

    const animation = await Animation.findById(id);

    if (!animation) {
      return res.status(404).json({ message: "Animation not found" });
    }

    res.status(200).json(animation);
  } catch (error) {
    console.error("Error fetching animation:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// Update animation details
const updateAnimation = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, description, public_id, secure_url, techniques } =
      req.body;

    const updatedAnimation = await Animation.findByIdAndUpdate(
      id,
      { title, category, description, public_id, secure_url, techniques },
      { new: true, runValidators: true }
    );

    if (!updatedAnimation) {
      return res.status(404).json({ message: "Animation not found" });
    }

    res.status(200).json({
      message: "Animation updated successfully",
      animation: updatedAnimation,
    });
  } catch (error) {
    console.error("Error updating animation:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// Delete animation
const deleteAnimation = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAnimation = await Animation.findByIdAndDelete(id);

    if (!deletedAnimation) {
      return res.status(404).json({ message: "Animation not found" });
    }

    res.status(200).json({ message: "Animation deleted successfully" });
  } catch (error) {
    console.error("Error deleting animation:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

module.exports = {
  addAnimation,
  getAnimations,
  getAnimationsByCategory,
  getAnimationById,
  updateAnimation,
  deleteAnimation,
};
