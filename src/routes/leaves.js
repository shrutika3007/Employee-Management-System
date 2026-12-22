const express = require('express');
const pool = require('../config/db');
const router = express.Router();
router.get('/', async (req,res,next) => {
  try {
    const [employees] = await pool.query("SELECT id,employee_code,first_name,last_name FROM employees WHERE employment_status <> 'Resigned' ORDER BY first_name");
    const [leaves] = await pool.query(`SELECT l.*,e.employee_code,CONCAT(e.first_name,' ',e.last_name) AS full_name FROM leave_requests l JOIN employees e ON e.id=l.employee_id ORDER BY l.applied_at DESC`);
    res.render('leaves',{title:'Leave Management',employees,leaves,error:null});
  } catch(err){next(err);}
});
router.post('/', async (req,res,next) => {
  try {
    if(req.body.end_date < req.body.start_date) throw new Error('End date cannot be before start date.');
    await pool.execute('INSERT INTO leave_requests(employee_id,leave_type,start_date,end_date,reason) VALUES(?,?,?,?,?)',
      [req.body.employee_id,req.body.leave_type,req.body.start_date,req.body.end_date,req.body.reason||null]);
    res.redirect('/leaves');
  } catch(err){next(err);}
});
router.post('/:id/status', async (req,res,next) => {
  try { if(!['Approved','Rejected','Pending'].includes(req.body.status)) return res.sendStatus(400); await pool.execute('UPDATE leave_requests SET status=? WHERE id=?',[req.body.status,req.params.id]); res.redirect('/leaves'); }
  catch(err){next(err);}
});
module.exports = router;