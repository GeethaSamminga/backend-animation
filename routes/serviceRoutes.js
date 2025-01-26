// routes/serviceRoutes.js
const express = require("express");
const {
  getAllServices,
  getServiceById,
  createService,
  editService,
  deleteService,
} = require("../controllers/serviceController");

const router = express.Router();

// Get all services
router.get("/", getAllServices);

// Get a service by ID
router.get("/:id", getServiceById);

// Create a new service (admin or authorized users)
router.post("/", createService);

// Edit an existing service by ID (admin or authorized users)
router.put("/:id", editService);

// Delete a service by ID (admin or authorized users)
router.delete("/:id", deleteService);

module.exports = router;
