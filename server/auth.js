// JWT (JSON Web Token) helpers
//
// What is a JWT?
// Think of it as a stamped ticket at a concert:
//   - The server "stamps" it (signs with a secret key)
//   - The browser carries it in every request
//   - The server checks the stamp — no database lookup needed!
//
// A JWT has 3 parts separated by dots:  header.payload.signature
// The payload stores user data (id, email, role) — visible but tamper-proof.

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('❌ Missing JWT_SECRET in your .env file');
  process.exit(1);
}

// Create a new token for a user
function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' }); // expires in 7 days
}

// ─── Middleware: requireAuth ───────────────────────────────────────────────────
// Add this to any route that needs the user to be logged in.
// It reads the JWT from the request header and blocks the request if invalid.
//
// The frontend sends the token like this:
//   fetch('/api/...', { headers: { Authorization: `Bearer ${token}` } })
//
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Please log in to access this page' });
  }

  try {
    const token = authHeader.split(' ')[1]; // grab the token after "Bearer "
    req.user = jwt.verify(token, JWT_SECRET); // decode & verify
    next(); // ✅ token is valid — continue to the route handler
  } catch (err) {
    return res.status(401).json({ error: 'Session expired. Please log in again.' });
  }
}

// ─── Middleware: requireAdmin ──────────────────────────────────────────────────
// Add this to any route that only admins should access.
// It first runs requireAuth, then checks the role inside the token.
//
function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied: Admins only' });
    }
    next(); // ✅ user is admin — continue
  });
}

module.exports = { signToken, requireAuth, requireAdmin };
