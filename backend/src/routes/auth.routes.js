const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller.js");

// register organisation + admin user
router.post("/register", authController.register);

// login
router.post("/login", authController.login);

module.exports = router;
