const db = require("../../models");
const { addLog } = require("../utils/logger.util.js");

const Employee = db.Employee;

module.exports = {
  getEmployees: async (req, res) => {
    try {
      const employees = await Employee.findAll({
        where: { organisation_id: req.user.orgId },
      });

      return res.json(employees);
    } catch (err) {
      console.error("Get Employees Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  getEmployee: async (req, res) => {
    try {
      const emp = await Employee.findOne({
        where: { id: req.params.id, organisation_id: req.user.orgId },
      });

      if (!emp) {
        return res.status(404).json({ error: "Employee not found" });
      }

      return res.json(emp);
    } catch (err) {
      console.error("Get Employee Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  createEmployee: async (req, res) => {
    try {
      const { first_name, last_name, email, phone } = req.body;

      if (!first_name || !email) {
        return res.status(400).json({ error: "Required fields missing" });
      }

      // Email must be unique within organization
      const existing = await Employee.findOne({
        where: { email, organisation_id: req.user.orgId },
      });

      if (existing) {
        return res.status(400).json({ error: "Employee email already exists" });
      }

      const emp = await Employee.create({
        first_name,
        last_name,
        email,
        phone,
        organisation_id: req.user.orgId,
      });

      await addLog(req.user, "EMPLOYEE_CREATED", { employeeId: emp.id });

      return res.status(201).json(emp);
    } catch (err) {
      console.error("Create Employee Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  updateEmployee: async (req, res) => {
    try {
      const emp = await Employee.findOne({
        where: { id: req.params.id, organisation_id: req.user.orgId },
      });

      if (!emp) {
        return res.status(404).json({ error: "Employee not found" });
      }

      // Prevent updating organisation_id
      const updates = { ...req.body };
      delete updates.organisation_id;

      await emp.update(updates);

      await addLog(req.user, "EMPLOYEE_UPDATED", { employeeId: emp.id });

      return res.json(emp);
    } catch (err) {
      console.error("Update Employee Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  deleteEmployee: async (req, res) => {
    try {
      const emp = await Employee.findOne({
        where: { id: req.params.id, organisation_id: req.user.orgId },
      });

      if (!emp) {
        return res.status(404).json({ error: "Employee not found" });
      }

      await emp.destroy();

      await addLog(req.user, "EMPLOYEE_DELETED", { employeeId: emp.id });

      return res.json({ message: "Employee deleted successfully" });
    } catch (err) {
      console.error("Delete Employee Error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },
};
