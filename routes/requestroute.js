const express = require("express");
const router = express.Router();
const { createRequest } = require("../controllers/requestController");

// POST route to create a new request
router.post("/submit-request", createRequest);

module.exports = router;
