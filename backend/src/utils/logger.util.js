const db = require("../../models");

exports.addLog = async (user, action, meta = {}) => {
  try {
    await db.Log.create({
      organisation_id: user.orgId,
      user_id: user.userId,
      action,
      meta,
    });
  } catch (err) {
    console.error("Log error:", err);
  }
};
