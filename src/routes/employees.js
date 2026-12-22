const express = require('express');
const pool = require('../config/db');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const [employees] = await pool.execute(`
      SELECT e.*, d.name AS department_name
      FROM employees e LEFT JOIN departments d ON d.id=e.department_id
      WHERE CONCAT(e.first_name,' ',e.last_name) LIKE ? OR e.employee_code LIKE ? OR e.email LIKE ?
      ORDER BY e.id DESC`, [`%${q}%`,`%${q}%`,`%${q}%`]);
    res.render('employees/index', { title: 'Employees', employees, q });
  } catch (err) { next(err); }
});

router.get('/new', async (req, res, next) => {
  try { const [departments] = await pool.query('SELECT * FROM departments ORDER BY name'); res.render('employees/form',{title:'Add Employee',employee:{},departments,error:null}); }
  catch(err){next(err);}
});

router.post('/', async (req, res, next) => {
  const {employee_code,first_name,last_name,email,phone,department_id,designation,joining_date,employment_status} = req.body;
  try {
    await pool.execute(`INSERT INTO employees (employee_code,first_name,last_name,email,phone,department_id,designation,joining_date,employment_status) VALUES (?,?,?,?,?,?,?,?,?)`,
      [employee_code,first_name,last_name,email,phone||null,department_id||null,designation||null,joining_date||null,employment_status||'Active']);
    res.redirect('/employees');
  } catch(err) {
    try { const [departments] = await pool.query('SELECT * FROM departments ORDER BY name'); res.status(400).render('employees/form',{title:'Add Employee',employee:req.body,departments,error:err.code==='ER_DUP_ENTRY'?'Employee ID or email already exists.':'Please check the details and try again.'}); }
    catch(e){next(e);}
  }
});

router.get('/:id/edit', async (req,res,next) => {
  try {
    const [[employee]] = await pool.execute('SELECT * FROM employees WHERE id=?',[req.params.id]);
    if(!employee) return res.status(404).render('404');
    const [departments] = await pool.query('SELECT * FROM departments ORDER BY name');
    res.render('employees/form',{title:'Edit Employee',employee,departments,error:null});
  } catch(err){next(err);}
});

router.post('/:id/update', async (req,res,next) => {
  const {employee_code,first_name,last_name,email,phone,department_id,designation,joining_date,employment_status} = req.body;
  try {
    await pool.execute(`UPDATE employees SET employee_code=?,first_name=?,last_name=?,email=?,phone=?,department_id=?,designation=?,joining_date=?,employment_status=? WHERE id=?`,
      [employee_code,first_name,last_name,email,phone||null,department_id||null,designation||null,joining_date||null,employment_status,req.params.id]);
    res.redirect('/employees');
  } catch(err){next(err);}
});

router.post('/:id/delete', async (req,res,next) => {
  try { await pool.execute('DELETE FROM employees WHERE id=?',[req.params.id]); res.redirect('/employees'); }
  catch(err){next(err);}
});
module.exports = router;