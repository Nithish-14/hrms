"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "organisations",
      [
        {
          id: 1,
          name: "Demo Company",
          created_at: new Date(),
        },
      ],
      {},
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("organisations", { id: 1 }, {});
  },
};
