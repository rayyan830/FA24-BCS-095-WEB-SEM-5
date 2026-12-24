// middleware/requireAdmin.js - lets the request through only when the admin is logged in
function requireAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();                         // logged in: go on to the admin route
  }
  req.flash('error', 'Please log in first');
  res.redirect('/admin/login');            // not logged in: back to the login page
}

module.exports = requireAdmin;
