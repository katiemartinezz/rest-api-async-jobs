const express = require("express");
const authenticateToken = require("../middlewear/authenticateTokens");
const jobController = require("../controllers/jobController");
const multer = require("multer");
const path = require("path");

const upload = multer({
  dest: path.join(__dirname, "../../uploads"), // __dirname = src/
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

const router = express.Router();

router.get("/jobs", authenticateToken, jobController.getJobs);
router.get("/jobs/:id", authenticateToken, jobController.getJobById);
router.post(
  "/jobs/upload",
  authenticateToken,
  upload.single("input"),
  jobController.uploadJob
);

module.exports = router;