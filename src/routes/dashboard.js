const express = require('express');
const pool = require('../config/db');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [[{ totalEmployees }]] = await pool.query("SELECT COUNT(*) AS totalEmployees FROM employees WHERE employment_status <> 'Resigned'");
    const [[{ departments }]] = await pool.query('SELECT COUNT(*) AS departments FROM departments');
    const [[{ pendingLeaves }]] = await pool.query("SELECT COUNT(*) AS pendingLeaves FROM leave_requests WHERE status='Pending'");
    const [[{ presentToday }]] = await pool.query("SELECT COUNT(*) AS presentToday FROM attendance WHERE attendance_date=CURDATE() AND status IN ('Present','Work From Home')");
    const [recent] = await pool.query(`
      SELECT e.id, e.employee_code, CONCAT(e.first_name,' ',e.last_name) AS full_name,
             e.designation, d.name AS department, e.employment_status
      FROM employees e LEFT JOIN departments d ON d.id=e.department_id
      ORDER BY e.created_at DESC LIMIT 6`);
    res.render('dashboard', { title: 'Dashboard', stats: { totalEmployees, departments, pendingLeaves, presentToday }, recent });
  } catch (err) { next(err); }
});
module.exports = router;