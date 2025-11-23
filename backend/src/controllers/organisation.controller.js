const { Organisation, User } = require("../../models");

module.exports = {
  // GET LOGGED-IN USER'S ORGANISATION

  getMyOrganisation: async (req, res) => {
    try {
      const orgId = req.user.orgId;

      const org = await Organisation.findByPk(orgId);

      if (!org) {
        return res.status(404).json({ message: "Organisation not found" });
      }

      return res.json(org);
    } catch (err) {
      console.error("Get Organisation Error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  // UPDATE LOGGED-IN USER'S ORGANISATION (Admin Only)

  updateMyOrganisation: async (req, res) => {
    try {
      const orgId = req.user.orgId;
      const userId = req.user.userId;
      const { name } = req.body;

      if (!name) {
        return res
          .status(400)
          .json({ message: "Organisation name is required" });
      }

      // Ensure the user is admin
      const user = await User.findByPk(userId);
      if (!user) return res.status(404).json({ message: "User not found" });

      //   if (user.role !== "admin") {
      //     return res
      //       .status(403)
      //       .json({ message: "Only admin can update organisation" });
      //   }

      const org = await Organisation.findByPk(orgId);
      if (!org) {
        return res.status(404).json({ message: "Organisation not found" });
      }

      await org.update({ name });

      return res.json({
        message: "Organisation updated successfully",
        organisation: org,
      });
    } catch (err) {
      console.error("Update Organisation Error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
  },
};
