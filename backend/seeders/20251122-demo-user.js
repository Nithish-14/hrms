"use strict";
const bcrypt = require("bcrypt");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const passwordHash = await bcrypt.hash("admin123", 10);

    await queryInterface.bulkInsert(
      "users",
      [
        {
          id: 1,
          organisation_id: 1,
          name: "Admin User",
          email: "admin@demo.com",
          password_hash: passwordHash,
          created_at: new Date(),
        },
      ],
      {},
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("users", { id: 1 }, {});
  },
};
