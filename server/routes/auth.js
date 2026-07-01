const express  = require('express');
const bcrypt   = require('bcryptjs');
const router   = express.Router();
const supabase = require('../db');
const { signToken } = require('../auth');

// ─── POST /api/register ───────────────────────────────────────────────────────
// What this does:
//   1. Validates the input fields
//   2. Checks if this is the first user (if yes, make them admin)
//   3. Hashes the password with bcrypt (so it's never stored as plain text)
//   4. Inserts the user into Supabase
//   5. Returns a JWT so the user is logged in immediately

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  // Validate required fields
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    // Check if there are any users yet (first user becomes admin)
    const { data: existingUsers } = await supabase
      .from('users')
      .select('id')
      .limit(1);

    const role = existingUsers.length === 0 ? 'admin' : 'user';

    // Hash the password — bcrypt is one-way so it can't be reversed
    // The "10" is the cost factor: higher = more secure but slightly slower
    const password_hash = await bcrypt.hash(password, 10);

    // Insert the new user into the database
    const { data, error } = await supabase
      .from('users')
      .insert([{ username, email, password_hash, role }])
      .select('id, username, email, role, created_at')
      .single();

    if (error) {
      // Error code 23505 = unique constraint violation (duplicate email or username)
      if (error.code === '23505') {
        return res.status(400).json({ error: 'Email or username is already taken' });
      }
      throw error;
    }

    // Create a JWT so they're logged in straight away
    const token = signToken({
      id: data.id,
      username: data.username,
      email: data.email,
      role: data.role
    });

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: { id: data.id, username: data.username, email: data.email, role: data.role }
    });

  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// ─── POST /api/login ──────────────────────────────────────────────────────────
// What this does:
//   1. Finds the user by email
//   2. Compares the typed password against the stored hash
//   3. Returns a JWT if correct

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    // Look up the user by email
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    // Use a vague message so attackers can't tell whether the email exists
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // bcrypt.compare hashes the typed password and checks if it matches
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Create and return the JWT
    const token = signToken({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    res.json({
      message: 'Login successful!',
      token,
      user: { id: user.id, username: user.username, email: user.email, role: user.role }
    });

  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
