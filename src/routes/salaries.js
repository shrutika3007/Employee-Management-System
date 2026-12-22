const express = require('express');
const pool = require('../config/db');
const router = express.Router();
router.get('/', async (req,res,next) => {
  try {
    const [employees] = await pool.query("SELECT id,employee_code,first_name,last_name FROM employees WHERE employment_status <> 'Resigned' ORDER BY first_name");
    const [records] = await pool.query(`SELECT s.*,e.employee_code,CONCAT(e.first_name,' ',e.last_name) AS full_name,(s.basic_salary+s.allowances-s.deductions) AS net_salary FROM salary_records s JOIN employees e ON e.id=s.employee_id ORDER BY s.salary_month DESC`);
    res.render('salaries',{title:'Salary Records',employees,records,error:null});
  } catch(err){next(err);}
});
router.post('/', async (req,res,next) => {
  try {
    await pool.execute(`INSERT INTO salary_records(employee_id,salary_month,basic_salary,allowances,deductions,paid_on) VALUES(?,?,?,?,?,?) ON DUPLICATE KEY UPDATE basic_salary=VALUES(basic_salary),allowances=VALUES(allowances),deductions=VALUES(deductions),paid_on=VALUES(paid_on)`,
      [req.body.employee_id,req.body.salary_month,req.body.basic_salary,req.body.allowances||0,req.body.deductions||0,req.body.paid_on||null]);
    res.redirect('/salaries');
  } catch(err){next(err);}
});
module.exports = router;