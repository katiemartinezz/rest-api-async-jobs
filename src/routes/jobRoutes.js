const express = require("express");
const authenticateToken = require("../middlewear/authenticateTokens");
const jobController = require("../controllers/jobController");


const router = express.Router();

router.get("/jobs", authenticateToken, jobController.getJobs);

module.exports = router;