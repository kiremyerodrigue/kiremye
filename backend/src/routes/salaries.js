const express = require('express');
const router = express.Router();

const authRequired = require('../middleware/authRequired');
const { query } = require('../db');

// Salary: id PK, employeeNumber FK, TotalDeduction, NetSalary, month (YYYY-MM)
router.post('/', authRequired, async (req, res) => {
  try {
    const { employeeNumber, TotalDeduction, NetSalary, month } = req.body || {};
    if (!employeeNumber || !TotalDeduction || !NetSalary || !month) {
      return res.status(400).json({ message: 'employeeNumber, TotalDeduction, NetSalary, month are required' });
    }

    await query(
      `INSERT INTO salary (employeeNumber, TotalDeduction, NetSalary, month)
       VALUES (?, ?, ?, ?)`,
      [employeeNumber, TotalDeduction, NetSalary, month]
    );

    res.json({ message: 'Salary inserted' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get('/', authRequired, async (req, res) => {
  try {
    const rows = await query(
      `SELECT s.id, s.employeeNumber, e.FirstName, e.LastName, e.Position, s.TotalDeduction, s.NetSalary, s.month,
              d.DepartementCode, d.DepartementName
       FROM salary s
       JOIN employee e ON e.employeeNumber = s.employeeNumber
       JOIN department d ON d.DepartementCode = e.departmentCode
       ORDER BY s.month DESC`
    );
    res.json({ data: rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.put('/:id', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    const { TotalDeduction, NetSalary, month } = req.body || {};

    await query(
      `UPDATE salary SET TotalDeduction = ?, NetSalary = ?, month = ? WHERE id = ?`,
      [TotalDeduction, NetSalary, month, id]
    );

    res.json({ message: 'Salary updated' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.delete('/:id', authRequired, async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM salary WHERE id = ?', [id]);
    res.json({ message: 'Salary deleted' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

