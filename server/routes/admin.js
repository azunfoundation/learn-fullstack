const express  = require('express');
const router   = express.Router();
const supabase = require('../db');
const { requireAdmin } = require('../auth');

// The requireAdmin middleware runs BEFORE the route handler.
// If the request has no valid JWT, or the role is not 'admin',
// it sends a 401/403 error and the route handler never runs.

// ─── GET /api/admin/users ─────────────────────────────────────────────────────
// Returns all registered users (latest first).
// IMPORTANT: never include password_hash in the response!

router.get('/admin/users', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, username, email, role, created_at') // password_hash is intentionally excluded
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error('Admin users error:', err.message);
    res.status(500).json({ error: 'Could not load users' });
  }
});

// ─── GET /api/admin/contacts ──────────────────────────────────────────────────
// Returns all contact form submissions (latest first).

router.get('/admin/contacts', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error('Admin contacts error:', err.message);
    res.status(500).json({ error: 'Could not load contacts' });
  }
});

module.exports = router;
