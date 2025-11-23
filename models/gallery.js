const mongoose = require("mongoose");

const AnimationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Wildlife", "Pets", "Mythical Creatures", "Others"], 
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
    type: [String], 
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Animation", AnimationSchema);
