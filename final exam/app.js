// app.js - starts the Samsung Shop server (Express + EJS)
require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./db');

const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS, images and other static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// read form posts (application/x-www-form-urlencoded) into req.body
app.use(express.urlencoded({ extended: false }));

// sessions: the session id is kept in an httpOnly cookie, the data stays on the server
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-only-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 2 * 60 * 60 * 1000 }   // 2 hours
}));
app.use(flash());

// values every view can use: is the admin logged in, and the flash messages
app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(req.session.isAdmin);
  res.locals.flashSuccess = req.flash('success');
  res.locals.flashError = req.flash('error');
  next();
});

// shop pages and admin panel
app.use('/', shopRoutes);
app.use('/admin', adminRoutes);

// catch-all 404 for every URL that no route answered
app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});

// error-handling middleware (4 parameters), registered last.
// Express 5 sends errors thrown in async routes here automatically.
// The error is logged on the server only; the visitor sees a generic 500 page with no technical details.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('500', (renderError, html) => {
    res.send(renderError ? 'Something went wrong. Please try again later.' : html);
  });
});

// connect to MongoDB first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Samsung Shop running at http://localhost:${PORT}`));
});
