const express = require("express");
const sessionController = require("../controllers/sessionController");

const router = express.Router();

router.post("/sessions", sessionController.createSession);
router.post("/sessions/tokens", sessionController.refreshSession);

module.exports = router;