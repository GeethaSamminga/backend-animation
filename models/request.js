const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true }, 
    message: { type: String, required: true }, 
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    status: { type: String, default: "Pending" }, 
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Request", requestSchema); 