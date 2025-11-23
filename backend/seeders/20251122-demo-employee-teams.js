"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "employee_teams",
      [
        {
          id: 1,
          employee_id: 1,
          team_id: 1,
          assigned_at: new Date(),
        },
        {
          id: 2,
          employee_id: 2,
          team_id: 2,
          assigned_at: new Date(),
        },
      ],
      {},
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("employee_teams", null, {});
  },
};
