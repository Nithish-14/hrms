const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { auth } = require("../middlewares/auth.middleware");

// Create user (admin creates new users)
router.post("/", auth, userController.createUser);

// Get all users in organisation
router.get("/", auth, userController.getUsers);

// Get single user
router.get("/:id", auth, userController.getUserById);

// Update user
router.put("/:id", auth, userController.updateUser);

// Delete user
router.delete("/:id", auth, userController.deleteUser);

module.exports = router;
