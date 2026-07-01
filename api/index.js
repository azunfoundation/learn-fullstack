// Load environment variables from .env file (must be first!)
require('dotenv').config();

const express = require('express');
const cors    = require('cors');
const path    = require('path');

// Import route handlers (each file handles a group of endpoints)
const authRoutes    = require('../server/routes/auth');
const contactRoutes = require('../server/routes/contact');
const adminRoutes   = require('../server/routes/admin');

const app = express();

// ─── Middleware ────────────────────────────────────────────────────────────────
// cors:           Allows the frontend to call the backend (required for browsers)
// express.json:   Lets us read JSON data sent in request bodies
// express.static: Serves all files in /public as a website (HTML, CSS, JS)
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// ─── API Routes ───────────────────────────────────────────────────────────────
// Any request starting with /api is routed here first
app.use('/api', authRoutes);      // POST /api/register, POST /api/login
app.use('/api', contactRoutes);   // POST /api/contact
app.use('/api', adminRoutes);     // GET  /api/admin/users, GET /api/admin/contacts

// ─── Fallback ─────────────────────────────────────────────────────────────────
// For any other URL, serve index.html (the homepage)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

// Export for Vercel (Vercel calls the app as a serverless function)
module.exports = app;
