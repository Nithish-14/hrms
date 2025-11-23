"use strict";
module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define(
    "Employee",
    {
      first_name: DataTypes.STRING,
      last_name: DataTypes.STRING,
      email: DataTypes.STRING,
      phone: DataTypes.STRING,
      organisation_id: DataTypes.INTEGER,
    },
    {
      tableName: "employees",
      underscored: true,
      timestamps: false,
    },
  );

  Employee.associate = function (models) {
    Employee.belongsTo(models.Organisation, { foreignKey: "organisation_id" });
    Employee.belongsToMany(models.Team, {
      through: models.EmployeeTeam,
      foreignKey: "employee_id",
    });
  };

  return Employee;
};
