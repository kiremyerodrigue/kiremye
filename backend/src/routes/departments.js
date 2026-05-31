const express = require('express');
const router = express.Router();

const authRequired = require('../middleware/authRequired');
const { query } = require('../db');

// Department: DepartementCode PK, DepartementName, GrossSalary
router.post('/', authRequired, async (req, res) => {
  try {
    const { DepartementCode, DepartementName, GrossSalary } = req.body || {};
    if (!DepartementCode || !DepartementName || !GrossSalary) {
      return res.status(400).json({ message: 'DepartementCode, DepartementName and GrossSalary are required' });
    }

    await query(
      `INSERT INTO department (DepartementCode, DepartementName, GrossSalary) VALUES (?, ?, ?)`,
      [DepartementCode, DepartementName, GrossSalary]
    );

    res.json({ message: 'Department inserted' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get('/', authRequired, async (req, res) => {
  try {
    const rows = await query('SELECT DepartementCode, DepartementName, GrossSalary FROM department ORDER BY DepartementCode');
    res.json({ data: rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

