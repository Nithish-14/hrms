"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "employees",
      [
        {
          id: 1,
          organisation_id: 1,
          first_name: "John",
          last_name: "Doe",
          email: "john.doe@demo.com",
          phone: "1234567890",
          created_at: new Date(),
        },
        {
          id: 2,
          organisation_id: 1,
          first_name: "Jane",
          last_name: "Smith",
          email: "jane.smith@demo.com",
          phone: "0987654321",
          created_at: new Date(),
        },
      ],
      {},
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("employees", null, {});
  },
};
