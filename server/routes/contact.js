const express  = require('express');
const router   = express.Router();
const supabase = require('../db');

// ─── POST /api/contact ────────────────────────────────────────────────────────
// Saves a contact form submission to the database.
// Anyone can submit this — no login required.

router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Validate all fields are present
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (message.trim().length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters' });
  }

  try {
    // Insert the contact submission into Supabase
    const { error } = await supabase
      .from('contacts')
      .insert([{ name: name.trim(), email: email.trim(), message: message.trim() }]);

    if (error) throw error;

    res.status(201).json({ message: 'Your message has been sent!' });

  } catch (err) {
    console.error('Contact error:', err.message);
    res.status(500).json({ error: 'Could not save your message. Please try again.' });
  }
});

module.exports = router;
