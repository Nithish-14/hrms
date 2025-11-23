const db = require("../../models");
const { addLog } = require("../utils/logger.util.js");

const Team = db.Team;
const Employee = db.Employee;
const EmployeeTeam = db.EmployeeTeam;

const { Sequelize } = require("../../models");

exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({
      where: { organisation_id: req.user.orgId },
      attributes: [
        "id",
        "name",
        "description",
        "organisation_id",
        [Sequelize.fn("COUNT", Sequelize.col("Employees.id")), "employeeCount"],
      ],
      include: [
        {
          model: Employee,
          attributes: [],
          through: { attributes: [] },
        },
      ],
      group: ["Team.id"],
      order: [["id", "ASC"]],
    });

    return res.json(teams);
  } catch (err) {
    console.error("Get Teams Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

exports.getTeamById = async (req, res) => {
  try {
    const { id } = req.params;

    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId },
      attributes: [
        "id",
        "name",
        "description",
        "organisation_id",
        [Sequelize.fn("COUNT", Sequelize.col("Employees.id")), "employeeCount"],
      ],
      include: [
        {
          model: Employee,
          attributes: ["id", "first_name", "last_name", "email", "phone"],
          through: { attributes: [] },
        },
      ],
      group: ["Team.id", "Employees.id"],
    });

    if (!team) return res.status(404).json({ message: "Team not found" });

    res.json(team);
  } catch (err) {
    console.error("Get Team Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all employees in a team
exports.getEmployeesInTeam = async (req, res) => {
  try {
    const teamId = req.params.teamId;

    const team = await Team.findOne({
      where: { id: teamId, organisation_id: req.user.orgId },
      include: [
        {
          model: Employee,
          through: { attributes: [] },
        },
      ],
    });

    if (!team) return res.status(404).json({ error: "Team not found" });

    res.json(team.Employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: "Team name is required" });

    const team = await Team.create({
      name,
      description,
      organisation_id: req.user.orgId,
    });

    await addLog(req.user, "TEAM_CREATED", { teamId: team.id });

    return res.status(201).json(team);
  } catch (err) {
    console.error("Create Team Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findOne({
      where: { id: req.params.id, organisation_id: req.user.orgId },
    });

    if (!team) return res.status(404).json({ error: "Team not found" });

    await team.update(req.body);
    await addLog(req.user, "TEAM_UPDATED", { teamId: team.id });

    return res.json(team);
  } catch (err) {
    console.error("Update Team Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findOne({
      where: { id: req.params.id, organisation_id: req.user.orgId },
    });

    if (!team) return res.status(404).json({ error: "Team not found" });

    await team.destroy();
    await addLog(req.user, "TEAM_DELETED", { teamId: team.id });

    return res.json({ message: "Team deleted successfully" });
  } catch (err) {
    console.error("Delete Team Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

exports.assignEmployee = async (req, res) => {
  try {
    const teamId = req.params.teamId;
    const { employeeId, employeeIds } = req.body;

    const team = await Team.findOne({
      where: { id: teamId, organisation_id: req.user.orgId },
    });
    if (!team) return res.status(404).json({ error: "Team not found" });

    let ids = [];
    if (employeeId) ids.push(employeeId);
    if (employeeIds && Array.isArray(employeeIds))
      ids = [...ids, ...employeeIds];

    if (!ids.length)
      return res.status(400).json({ error: "No employee IDs provided" });

    const employees = await Employee.findAll({
      where: { id: ids, organisation_id: req.user.orgId },
    });

    if (!employees.length)
      return res.status(404).json({ error: "No valid employees found" });

    const relations = await Promise.all(
      employees.map((emp) =>
        EmployeeTeam.findOrCreate({
          where: { employee_id: emp.id, team_id: team.id },
        }),
      ),
    );

    await addLog(req.user, "EMPLOYEE_ASSIGNED", {
      teamId: team.id,
      employeeIds: employees.map((e) => e.id),
    });

    return res.json({ message: "Employees assigned successfully", relations });
  } catch (err) {
    console.error("Assign Employee Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

exports.unassignEmployee = async (req, res) => {
  try {
    const teamId = req.params.teamId;
    const { employeeId, employeeIds } = req.body;

    let ids = [];
    if (employeeId) ids.push(employeeId);
    if (employeeIds && Array.isArray(employeeIds))
      ids = [...ids, ...employeeIds];

    if (!ids.length)
      return res.status(400).json({ error: "No employee IDs provided" });

    await EmployeeTeam.destroy({
      where: { employee_id: ids, team_id: teamId },
    });

    await addLog(req.user, "EMPLOYEE_UNASSIGNED", {
      teamId,
      employeeIds: ids,
    });

    return res.json({ message: "Employees unassigned successfully" });
  } catch (err) {
    console.error("Unassign Employee Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};
