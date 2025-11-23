"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "teams",
      [
        {
          id: 1,
          organisation_id: 1,
          name: "Development",
          description: "Backend and Frontend team",
          created_at: new Date(),
        },
        {
          id: 2,
          organisation_id: 1,
          name: "Marketing",
          description: "Handles marketing and outreach",
          created_at: new Date(),
        },
      ],
      {},
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("teams", null, {});
  },
};
