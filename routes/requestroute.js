const express = require("express");
const router = express.Router();
const { createRequest } = require("../controllers/requestController");

router.post("/submit-request", createRequest);

module.exports = router;
