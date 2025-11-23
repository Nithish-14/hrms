module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      email: DataTypes.STRING,
      password_hash: DataTypes.STRING,
      name: DataTypes.STRING,
      organisation_id: DataTypes.INTEGER,
    },
    {
      tableName: "users",
      underscored: true,
      timestamps: false,
    },
  );

  User.associate = function (models) {
    User.belongsTo(models.Organisation, { foreignKey: "organisation_id" });
  };

  return User;
};
