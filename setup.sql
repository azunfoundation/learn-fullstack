-- ================================================
-- LearnStack — Database Setup
-- Run this entire file in Supabase SQL Editor:
-- Supabase Dashboard → SQL Editor → New Query → Paste → Run
-- ================================================

-- Table 1: Users (stores registered accounts)
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  username      VARCHAR(50)  UNIQUE NOT NULL,
  email         VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT         NOT NULL,
  role          VARCHAR(10)  NOT NULL DEFAULT 'user',
  created_at    TIMESTAMPTZ  DEFAULT NOW()
);

-- Table 2: Contacts (stores contact form submissions)
CREATE TABLE IF NOT EXISTS contacts (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL,
  message    TEXT         NOT NULL,
  created_at TIMESTAMPTZ  DEFAULT NOW()
);

-- Disable Row Level Security for this learning project
-- (In a production app, you'd configure RLS policies instead)
ALTER TABLE users    DISABLE ROW LEVEL SECURITY;
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;
