// Custom middleware 2: authentication check (token-based, JWT)
// Routes that use it can only be reached with a valid "Authorization: Bearer <token>" header.
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Please log in first (no token sent).' });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.sub, name: payload.name, email: payload.email };
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Your session has expired or the token is invalid. Please log in again.' });
  }
}

module.exports = requireAuth;
