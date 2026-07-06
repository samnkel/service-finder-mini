# service-finder-mini

This project has been switched from Firebase/Firestore to Supabase.

## What changed
- Backend now uses Supabase via the official JavaScript client.
- Frontend now uses the same client for browser-side access.
- Environment variables are provided through example files for both sides.

## Setup
1. Copy the example environment files and fill in your Supabase credentials:
   - backend/.env.example -> backend/.env
   - frontend/.env.example -> frontend/.env
2. Install dependencies:
   - backend: npm install
   - frontend: npm install
3. Start the backend:
   - npm run dev

## Required environment variables
- Backend:
  - SUPABASE_URL
  - SUPABASE_SERVICE_ROLE_KEY
- Frontend:
  - VITE_SUPABASE_URL
  - VITE_SUPABASE_ANON_KEY
