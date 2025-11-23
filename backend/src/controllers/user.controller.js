const bcrypt = require("bcrypt");
const { User, Organisation } = require("../../models");
const { addLog } = require("../utils/logger.util.js");

module.exports = {
  // Create a new user (admin-created)
  createUser: async (req, res) => {
    try {
      const { email, password, name } = req.body;
      const orgId = req.user.orgId;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      // Check if email already exists in the org
      const existingUser = await User.findOne({
        where: { email, organisation_id: orgId },
      });
      if (existingUser) {
        return res.status(400).json({ message: "Email already in use" });
      }

      const password_hash = await bcrypt.hash(password, 10);

      const user = await User.create({
        organisation_id: orgId,
        email,
        name,
        password_hash,
      });

      await addLog(req.user, "USER_CREATED", { userId: user.id });

      res.status(201).json(user);
    } catch (err) {
      console.error("Create User Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // Get all users in the organisation
  getUsers: async (req, res) => {
    try {
      const orgId = req.user.orgId;

      const users = await User.findAll({
        where: { organisation_id: orgId },
        attributes: { exclude: ["password_hash"] }, // hide passwords
      });

      res.json(users);
    } catch (err) {
      console.error("Get Users Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // Get a specific user by ID
  getUserById: async (req, res) => {
    try {
      const orgId = req.user.orgId;
      const { id } = req.params;

      const user = await User.findOne({
        where: { id, organisation_id: orgId },
        attributes: { exclude: ["password_hash"] },
      });

      if (!user) return res.status(404).json({ message: "User not found" });

      res.json(user);
    } catch (err) {
      console.error("Get User Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // Update a user
  updateUser: async (req, res) => {
    try {
      const orgId = req.user.orgId;
      const { id } = req.params;
      const { name, email, password } = req.body;

      const user = await User.findOne({
        where: { id, organisation_id: orgId },
      });
      if (!user) return res.status(404).json({ message: "User not found" });

      if (password) {
        user.password_hash = await bcrypt.hash(password, 10);
      }

      await user.update({
        name: name || user.name,
        email: email || user.email,
        password_hash: user.password_hash,
      });

      await addLog(req.user, "USER_UPDATED", { userId: user.id });

      res.json(user);
    } catch (err) {
      console.error("Update User Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  // Delete a user
  deleteUser: async (req, res) => {
    try {
      const orgId = req.user.orgId;
      const { id } = req.params;

      const user = await User.findOne({
        where: { id, organisation_id: orgId },
      });
      if (!user) return res.status(404).json({ message: "User not found" });

      await user.destroy();
      await addLog(req.user, "USER_DELETED", { userId: id });

      res.json({ message: "User deleted successfully" });
    } catch (err) {
      console.error("Delete User Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  },
};
