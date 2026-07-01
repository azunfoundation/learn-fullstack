# LearnStack — Full-Stack Learning Project

A complete full-stack web app built to learn how **frontend**, **backend**, **authentication**, **databases**, and **deployment** work together.

**Stack:** Node.js + Express · Supabase (PostgreSQL) · JWT Auth · Vercel

---

## Project Structure

```
learn-fullstack/
├── api/index.js              ← Express server (entry point)
├── server/
│   ├── db.js                 ← Supabase database client
│   ├── auth.js               ← JWT sign + middleware
│   └── routes/
│       ├── auth.js           ← POST /api/register  POST /api/login
│       ├── contact.js        ← POST /api/contact
│       └── admin.js          ← GET  /api/admin/users  /api/admin/contacts
├── public/
│   ├── style.css             ← Shared styles
│   ├── index.html            ← Home page
│   ├── register.html         ← Registration form
│   ├── login.html            ← Login form
│   ├── dashboard.html        ← User dashboard
│   ├── contact.html          ← Contact form
│   └── admin.html            ← Admin dashboard
├── setup.sql                 ← Run this in Supabase SQL Editor
├── vercel.json               ← Vercel deployment config
├── .env.example              ← Copy to .env and fill in your values
└── package.json
```

---

## Step 1 — Set up Supabase (Database)

1. Go to **[supabase.com](https://supabase.com)** → click **Start your project** → sign in with GitHub
2. Click **New project** → give it a name (e.g. `learn-fullstack`) → choose a region → click **Create**
3. Wait ~1 minute for the project to be ready
4. Click **SQL Editor** in the left sidebar → click **New query**
5. Open the `setup.sql` file from this project, copy all its contents, paste into Supabase, click **Run**
6. You should see "Success" — your two tables are created!
7. Go to **Project Settings** (gear icon) → **API** → copy:
   - **Project URL** (looks like `https://abcxyz.supabase.co`)
   - **anon public** key (a long string starting with `eyJ...`)

---

## Step 2 — Configure Environment Variables

1. In this project folder, create a file called `.env` (copy from `.env.example`)
2. Fill in your real values:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...your_anon_key...
JWT_SECRET=any_long_random_string_you_make_up_abc123
PORT=3000
```

> ⚠️ Never commit `.env` to GitHub. It's already in `.gitignore`.

---

## Step 3 — Run Locally

```bash
npm install        # install dependencies (only needed once)
npm run dev        # start the server
```

Open **http://localhost:3000** in your browser.

**Test the full flow:**
1. Go to Register → create an account → you'll be automatically made **admin** (first user)
2. Check your Supabase dashboard → Table Editor → `users` table → see your row!
3. Submit the Contact form → check the `contacts` table in Supabase
4. Visit the Admin page → see both tables displayed
5. Register a second account → it gets `user` role → Admin page is blocked for them

---

## Step 4 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
```

1. Go to **[github.com](https://github.com)** → click **New repository**
2. Name it `learn-fullstack` → click **Create repository**
3. Copy the commands GitHub shows you (the `git remote add origin ...` block) and run them

---

## Step 5 — Deploy to Vercel (Free)

1. Go to **[vercel.com](https://vercel.com)** → click **Sign Up** → use GitHub
2. Click **Add New Project** → select your `learn-fullstack` repository → click **Import**
3. Before clicking Deploy, click **Environment Variables** and add:

| Name | Value |
|---|---|
| `SUPABASE_URL` | your Supabase project URL |
| `SUPABASE_ANON_KEY` | your Supabase anon key |
| `JWT_SECRET` | same random string from your `.env` |

4. Click **Deploy** → wait ~30 seconds → your app is live! 🎉
5. Vercel gives you a URL like `https://learn-fullstack.vercel.app`

**From now on:** every `git push` automatically re-deploys your app.

---

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/register` | None | Register a new user |
| POST | `/api/login` | None | Login, returns JWT |
| POST | `/api/contact` | None | Submit contact form |
| GET | `/api/admin/users` | Admin JWT | Get all users |
| GET | `/api/admin/contacts` | Admin JWT | Get all contacts |

---

## How Auth Works (Quick Summary)

```
1. Register  →  password hashed with bcrypt  →  saved to Supabase
2. Login     →  bcrypt checks password       →  server returns JWT token
3. Browser   →  stores JWT in localStorage
4. Admin API →  browser sends JWT in header  →  server verifies it
```

The **first registered user** automatically becomes admin.
