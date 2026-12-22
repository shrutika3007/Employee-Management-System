const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const router = express.Router();

router.get('/login', (req, res) => {
  if (req.session.admin) return res.redirect('/');
  res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.execute('SELECT * FROM admins WHERE email = ?', [email]);
    if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
      return res.status(401).render('login', { error: 'Invalid email or password.' });
    }
    req.session.admin = { id: rows[0].id, name: rows[0].name, email: rows[0].email };
    res.redirect('/');
  } catch (err) {
    res.status(500).render('login', { error: 'Unable to sign in. Check database setup.' });
  }
});

router.post('/logout', (req, res) => req.session.destroy(() => res.redirect('/login')));
module.exports = router;