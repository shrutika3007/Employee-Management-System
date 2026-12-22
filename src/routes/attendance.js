const express = require('express');
const pool = require('../config/db');
const router = express.Router();
router.get('/', async (req,res,next) => {
  try {
    const [employees] = await pool.query("SELECT id,employee_code,first_name,last_name FROM employees WHERE employment_status <> 'Resigned' ORDER BY first_name");
    const [records] = await pool.query(`SELECT a.*,e.employee_code,CONCAT(e.first_name,' ',e.last_name) AS full_name FROM attendance a JOIN employees e ON e.id=a.employee_id ORDER BY attendance_date DESC,a.id DESC LIMIT 100`);
    res.render('attendance',{title:'Attendance',employees,records,error:null});
  } catch(err){next(err);}
});
router.post('/', async (req,res,next) => {
  try {
    await pool.execute(`INSERT INTO attendance(employee_id,attendance_date,status,remarks) VALUES(?,?,?,?) ON DUPLICATE KEY UPDATE status=VALUES(status),remarks=VALUES(remarks)`,
      [req.body.employee_id,req.body.attendance_date,req.body.status,req.body.remarks||null]);
    res.redirect('/attendance');
  } catch(err){next(err);}
});
module.exports = router;