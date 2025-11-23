"use strict";
module.exports = (sequelize, DataTypes) => {
  const Log = sequelize.define(
    "Log",
    {
      organisation_id: DataTypes.INTEGER,
      user_id: DataTypes.INTEGER,
      action: DataTypes.STRING,
      meta: DataTypes.JSONB,
    },
    {
      tableName: "logs",
      underscored: true,
      timestamps: false,
    },
  );
  return Log;
};
