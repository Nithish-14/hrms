"use strict";
module.exports = (sequelize, DataTypes) => {
  const Organisation = sequelize.define(
    "Organisation",
    {
      name: DataTypes.STRING,
    },
    {
      tableName: "organisations",
      underscored: true,
      timestamps: false,
    },
  );
  Organisation.associate = function (models) {
    Organisation.hasMany(models.User, { foreignKey: "organisation_id" });
    Organisation.hasMany(models.Employee, { foreignKey: "organisation_id" });
    Organisation.hasMany(models.Team, { foreignKey: "organisation_id" });
  };
  return Organisation;
};
