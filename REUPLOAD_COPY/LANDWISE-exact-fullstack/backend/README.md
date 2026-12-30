# Land Governance Platform — Backend (SIH26019)

Tested end-to-end. All endpoints below are confirmed working.

## Setup in VS Code (Day 1, ~20 minutes)

1. **Open the `backend/` folder in VS Code.**

2. **Create a virtual environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate        # Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up your `.env` file:**
   ```bash
   cp .env.example .env            # Windows CMD: copy .env.example .env
   ```
   Then edit `.env`:
   - For the fastest path (no Postgres install needed), set:
     `DATABASE_URL=sqlite:///./demo.db`
   - If you do have Postgres running, use the real connection string instead.
   - Add your `GROQ_API_KEY` (needed only for `/ask`).

5. **Seed the database** (creates tables + demo districts + demo users):
   ```bash
   python seed.py
   ```
   This prints 3 demo login accounts — password is `demo123` for all:
   - researcher@demo.gov
   - policymaker@demo.gov
   - public@demo.gov

6. **Add PDFs and build the search index** (for `/ask` to work):
   - Drop 5–10 PDFs into `data/documents/`
   - Run: `python -m rag.ingest`

7. **Run the server:**
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   Open **http://localhost:8000/docs** — this is Swagger, an interactive
   page where you can test every endpoint by clicking "Try it out"
   before your frontend dev even connects.

## Endpoints

| Method | Route | Auth needed? |
|---|---|---|
| POST | `/auth/login` | no |
| GET | `/auth/me` | yes (Bearer token) |
| GET | `/districts` | no |
| GET | `/districts/{id}` | no |
| POST | `/ask` | no |
| POST | `/upload-doc` | no |
| POST | `/simulate` | no |
| GET | `/innovation-portal` | no |
| GET | `/health` | no |

## Known gotcha already fixed for you

`passlib` + newer `bcrypt` versions (5.x) have a compatibility bug that
throws `password cannot be longer than 72 bytes`. `requirements.txt`
already pins `bcrypt==4.0.1` to avoid this — don't upgrade it.

## Deploying (do this on Day 1, not Day 3)

- **Render or Railway** for the backend — both have free tiers and auto-deploy from GitHub.
- Set the same environment variables from `.env` in the platform's dashboard.
- If using SQLite, note free tiers often wipe the filesystem on redeploy —
  re-run `python seed.py` after each deploy, or switch to a free Postgres
  instance (Render/Railway both offer one) if you want data to persist.
- Confirm `/health` returns `{"status": "ok"}` on the live URL before
  connecting the frontend.

## What's intentionally NOT built (see workflow doc for reasoning)

- No signup/password reset — 3 hardcoded demo users is enough
- No PostGIS — geometry is stored as plain JSON, fine since we only
  hand it to Leaflet, never run spatial queries
- No async job queue for document embedding — runs inline, fine for a
  handful of demo PDFs
- No automated tests — manual run-through of the demo script is enough
  at this scale

## Pre-demo checklist

- [ ] Pre-test and memorize 5 questions that give good `/ask` answers
- [ ] Call `/ask` once before going on stage to warm up the model (first call is slower)
- [ ] Confirm deployed URL is reachable from the venue's network
- [ ] Have a screen-recorded backup video of the full demo flow
