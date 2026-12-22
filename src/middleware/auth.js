module.exports = (req, res, next) => {
  if (!req.session.admin) return res.redirect('/login');
  res.locals.admin = req.session.admin;
  next();
};