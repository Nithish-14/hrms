const express = require("express");
const router = express.Router();
const organisationController = require("../controllers/organisation.controller");
const { auth } = require("../middlewares/auth.middleware");

// Get current user's organisation details
router.get("/me", auth, organisationController.getMyOrganisation);

// Update organisation (admin only)
router.put("/update", auth, organisationController.updateMyOrganisation);

module.exports = router;
