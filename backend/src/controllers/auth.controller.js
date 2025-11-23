const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Organisation, User } = require("../../models");

module.exports = {
  register: async (req, res) => {
    try {
      const { orgName, adminName, email, password } = req.body;

      if (!orgName || !adminName || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Is email already used?
      const existing = await User.findOne({ where: { email } });
      if (existing) {
        return res.status(400).json({ message: "Email already in use" });
      }

      // Create organisation
      const organisation = await Organisation.create({ name: orgName });

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create admin user belonging to organisation
      const user = await User.create({
        name: adminName,
        email,
        password_hash: passwordHash,
        organisation_id: organisation.id,
      });

      // JWT Token
      const token = jwt.sign(
        {
          userId: user.id,
          orgId: organisation.id,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" },
      );

      return res.status(201).json({
        message: "Organisation and admin user created successfully",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          organisation_id: organisation.id,
        },
        organisation,
      });
    } catch (err) {
      console.error("Register error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  },

  login: async (req, res) => {
    try {
      const { orgName, email, password } = req.body;

      if (!orgName || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const org = await Organisation.findOne({
        where: { name: orgName },
      });

      if (!org) {
        return res.status(404).json({ message: "Organization not found" });
      }

      const user = await User.findOne({
        where: {
          email,
          organisation_id: org.id,
        },
      });

      if (!user) {
        return res.status(404).json({ message: "Invalid credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        {
          userId: user.id,
          orgId: org.id,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" },
      );

      return res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          organisation_id: org.id,
        },
        organisation: org,
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ message: "Server error" });
    }
  },
};
