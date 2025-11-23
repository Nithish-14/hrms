const { Log } = require("../../models");

module.exports = {
  // Get all logs for the organisation (admin only)
  getLogs: async (req, res, next) => {
    try {
      const orgId = req.user.orgId;

      const logs = await Log.findAll({
        where: { organisation_id: orgId },
        order: [["timestamp", "DESC"]],
      });

      res.json(logs);
    } catch (err) {
      next(err);
    }
  },

  // get a single log by ID
  getLogById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const orgId = req.user.orgId;

      const log = await Log.findOne({
        where: { id, organisation_id: orgId },
      });

      if (!log) return res.status(404).json({ message: "Log not found" });

      res.json(log);
    } catch (err) {
      next(err);
    }
  },
};
