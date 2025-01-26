const mongoose = require("mongoose");

const AnimationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Wildlife", "Pets", "Mythical Creatures", "Others"], // Example categories
  },
  description: {
    type: String,
    required: true,
  },
  public_id: {
    type: String,
    required: true,
  },
  secure_url: {
    type: String,
    required: true,
  },
  techniques: {
    type: [String], // Array of techniques (e.g., "Blender", "Maya")
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Animation", AnimationSchema);
