const express = require("express");
const {
  getAllServices,
  getServiceById,
  createService,
  editService,
  deleteService,
} = require("../controllers/serviceController");

const router = express.Router();

router.get("/", getAllServices);

router.get("/:id", getServiceById);

router.post("/", createService);

router.put("/:id", editService);

router.delete("/:id", deleteService);

module.exports = router;
