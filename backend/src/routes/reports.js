const express = require('express');
const router = express.Router();

const authRequired = require('../middleware/authRequired');
const { query } = require('../db');

// Monthly payroll composed: FirstName, LastName, Position, Department, NetSalary
router.get('/monthly-payroll/:month', authRequired, async (req, res) => {
  try {
    const { month } = req.params;
    const rows = await query(
      `SELECT e.FirstName, e.LastName, e.Position,
              d.DepartementName AS Department,
              s.NetSalary
       FROM salary s
       JOIN employee e ON e.employeeNumber = s.employeeNumber
       JOIN department d ON d.DepartementCode = e.departmentCode
       WHERE s.month = ?
       ORDER BY e.LastName, e.FirstName`,
      [month]
    );

    res.json({ data: rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

