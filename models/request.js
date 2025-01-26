// models/Request.js
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // User's name who is submitting the request
    email: { type: String, required: true }, // User's email address
    message: { type: String, required: true }, // The user's message describing their custom animation request
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    status: { type: String, default: "Pending" }, // The current status of the request (e.g., "Pending", "In Progress", "Completed")
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields to track when the request was made and last updated
);

module.exports = mongoose.model("Request", requestSchema); // Export the model to use it in the application
