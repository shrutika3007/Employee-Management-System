require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const pool = require('./src/config/db');
const auth = require('./src/middleware/auth');

const app = express();
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'src/views'));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'development-secret-change-me',
  resave: false, saveUninitialized: false,
  cookie: { httpOnly:true, sameSite:'lax', maxAge: 1000*60*60*8 }
}));
app.use((req,res,next)=>{res.locals.currentPath=req.path;res.locals.admin=req.session.admin||null;next();});
app.use('/',require('./src/routes/auth'));
app.use(auth);
app.use('/',require('./src/routes/dashboard'));
app.use('/employees',require('./src/routes/employees'));
app.use('/departments',require('./src/routes/departments'));
app.use('/attendance',require('./src/routes/attendance'));
app.use('/leaves',require('./src/routes/leaves'));
app.use('/salaries',require('./src/routes/salaries'));
app.use((req,res)=>res.status(404).render('404'));
app.use((err,req,res,next)=>{console.error(err);res.status(500).render('error',{message:'Something went wrong. Please check the server/database logs.'});});

const port = process.env.PORT || 3000;
pool.getConnection().then(c=>{c.release();app.listen(port,()=>console.log(`EMS running at http://localhost:${port}`));})
.catch(err=>{console.error('Database connection failed:',err.message);console.error('Import database/schema.sql and check your .env file.');process.exit(1);});