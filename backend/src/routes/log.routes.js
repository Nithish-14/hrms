const router = require("express").Router();
const { auth } = require("../middlewares/auth.middleware");
const logController = require("../controllers/log.controller");

// List all logs for org
router.get("/", auth, logController.getLogs);

// Get a single log by ID
router.get("/:id", auth, logController.getLogById);

module.exports = router;
