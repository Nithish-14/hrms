const router = require("express").Router();
const { auth } = require("../middlewares/auth.middleware");
const team = require("../controllers/team.controller");

router.get("/", auth, team.getTeams);
router.get("/:id", auth, team.getTeamById);
router.get("/:teamId/employees", auth, team.getEmployeesInTeam);
router.post("/", auth, team.createTeam);
router.put("/:id", auth, team.updateTeam);
router.delete("/:id", auth, team.deleteTeam);

// Employee assignment/unassignment
router.post("/:teamId/assign", auth, team.assignEmployee);
router.post("/:teamId/unassign", auth, team.unassignEmployee);

module.exports = router;
