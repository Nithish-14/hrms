const router = require("express").Router();
const { auth } = require("../middlewares/auth.middleware");
const emp = require("../controllers/employee.controller");

// All employee operations require logged-in user
router.get("/", auth, emp.getEmployees);
router.get("/:id", auth, emp.getEmployee);
router.post("/", auth, emp.createEmployee);
router.put("/:id", auth, emp.updateEmployee);
router.delete("/:id", auth, emp.deleteEmployee);

module.exports = router;
