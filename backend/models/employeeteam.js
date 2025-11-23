"use strict";
module.exports = (sequelize, DataTypes) => {
  const EmployeeTeam = sequelize.define(
    "EmployeeTeam",
    {
      employee_id: DataTypes.INTEGER,
      team_id: DataTypes.INTEGER,
    },
    {
      tableName: "employee_teams",
      underscored: true,
      timestamps: false,
    },
  );
  return EmployeeTeam;
};
