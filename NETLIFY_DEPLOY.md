# Netlify Deployment Guide

This project is configured for deployment on Netlify. It uses Vite for the frontend and Netlify Functions for the specialized Authentication server (migrated from the standalone Express server). The interaction with Supabase for data (other than Auth) happens directly from the client.

## 1. Prerequisites

- A [Netlify](https://www.netlify.com/) account.
- A [Supabase](https://supabase.com/) project (which you likely already have).

## 2. Environment Variables

You must set the following environment variables in your Netlify Site Settings (**Site configuration > Environment variables**).

### Frontend Variables
These are needed for the Vite build.

- `VITE_SUPABASE_URL`: Your Supabase Project URL.
- `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Public Key.
- `VITE_BETTER_AUTH_URL`: The URL of your deployed Netlify site (e.g., `https://your-app-name.netlify.app`). This tells the client where to find the auth endpoints.

### Backend (Function) Variables
These are needed for the serverless function handling authentication.

- `DATABASE_URL`: Your Supabase PostgreSQL connection string. 
  - **Important**: usage of the **Session Pooler** (usually port 6543) is recommended for serverless environments.
  - Format: `postgres://[user]:[password]@[host]:6543/[db_name]?pgbouncer=true`
- `BETTER_AUTH_SECRET`: A long, random string used to sign session tokens. (You can generate one with `openssl rand -hex 32` or similar).
- `BETTER_AUTH_URL`: Same as `VITE_BETTER_AUTH_URL` (e.g., `https://your-app-name.netlify.app`).
- `CLIENT_URL`: Same as `BETTER_AUTH_URL`.

## 3. Deployment Steps

1.  **Push to GitHub**: Ensure this code is pushed to your GitHub repository.
2.  **Import to Netlify**:
    - Go to Netlify Dashboard > **Add new site** > **Import an existing project**.
    - Connect to GitHub and select your repository.
3.  **Configure Build**:
    - Netlify should automatically detect the settings from `netlify.toml`:
        - **Build command**: `npm run build`
        - **Publish directory**: `dist`
        - **Functions directory**: `netlify/functions` (auto-detected)
4.  **Add Environment Variables**: Add the variables listed above in Step 2.
5.  **Deploy**: Click **Deploy site**.

## 4. Troubleshooting

- **Auth Errors**: If authentication fails, check the Netlify Function logs in the Netlify Dashboard to see if there are database connection errors. Ensure `DATABASE_URL` is correct and accessible.
- **Empty/White Screen or `getSession` Error**: If you see a white screen or "Cannot read properties of undefined (reading 'getSession')" in the console, it means the **Frontend Environment Variables** (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) are missing or incorrect in Netlify.
- **CORS/Redirects**: The `netlify.toml` handles routing `/api/auth/*` to the serverless function. If you see 404s on auth routes, verify the redirects in `netlify.toml` are being picked up (Netlify summary will show "1 redirect rule processed").
