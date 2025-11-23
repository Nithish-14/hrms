"use strict";
module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define(
    "Team",
    {
      name: DataTypes.STRING,
      description: DataTypes.TEXT,
      organisation_id: DataTypes.INTEGER,
    },
    {
      tableName: "teams",
      underscored: true,
      timestamps: false,
    },
  );

  Team.associate = function (models) {
    Team.belongsTo(models.Organisation, { foreignKey: "organisation_id" });
    Team.belongsToMany(models.Employee, {
      through: models.EmployeeTeam,
      foreignKey: "team_id",
    });
  };

  return Team;
};
