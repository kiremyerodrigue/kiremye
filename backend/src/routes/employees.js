const express = require('express');
const router = express.Router();

const authRequired = require('../middleware/authRequired');
const { query } = require('../db');

// Employee schema: employeeNumber (PK), FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode (FK)
router.post('/', authRequired, async (req, res) => {
  try {
    const {
      employeeNumber,
      firstName,
      lastName,
      position,
      address,
      telephone,
      gender,
      hiredDate,
      departmentCode,
    } = req.body || {};

    if (!employeeNumber || !firstName || !lastName || !departmentCode) {
      return res.status(400).json({ message: 'employeeNumber, firstName, lastName, departmentCode are required' });
    }

    await query(
      `INSERT INTO employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [employeeNumber, firstName, lastName, position || null, address || null, telephone || null, gender || null, hiredDate || null, departmentCode]
    );

    res.json({ message: 'Employee inserted' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get('/', authRequired, async (req, res) => {
  try {
    const rows = await query(
      `SELECT e.employeeNumber, e.FirstName, e.LastName, e.Position, e.Address, e.Telephone, e.Gender, e.hiredDate, d.DepartementCode, d.DepartementName
       FROM employee e
       JOIN department d ON d.DepartementCode = e.departmentCode
       ORDER BY e.employeeNumber`
    );
    res.json({ data: rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

