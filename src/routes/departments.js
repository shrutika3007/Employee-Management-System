const express = require('express');
const pool = require('../config/db');
const router = express.Router();
router.get('/', async (req,res,next) => {
  try {
    const [departments] = await pool.query(`SELECT d.*, COUNT(e.id) AS employee_count FROM departments d LEFT JOIN employees e ON e.department_id=d.id GROUP BY d.id ORDER BY d.name`);
    res.render('departments',{title:'Departments',departments,error:null});
  } catch(err){next(err);}
});
router.post('/', async (req,res,next) => {
  try { await pool.execute('INSERT INTO departments(name,description) VALUES(?,?)',[req.body.name,req.body.description||null]); res.redirect('/departments'); }
  catch(err){ const [departments]=await pool.query('SELECT d.*,COUNT(e.id) AS employee_count FROM departments d LEFT JOIN employees e ON e.department_id=d.id GROUP BY d.id'); res.status(400).render('departments',{title:'Departments',departments,error:'Department name must be unique.'}); }
});
router.post('/:id/delete', async (req,res,next) => {
  try { await pool.execute('DELETE FROM departments WHERE id=?',[req.params.id]); res.redirect('/departments'); } catch(err){next(err);}
});
module.exports = router;