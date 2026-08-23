# LANDWISE — Exact Uploaded Frontend + Backend

The visual frontend in this folder comes directly from the supplied `Frontend.zip`. Its layout, colours, images, typography and CSS have been preserved. Only the API wiring and related data-field mismatches were corrected.

## Run on Windows

1. Open this folder in VS Code.
2. Run `npm install`.
3. Double-click `setup-backend.bat` once.
4. Double-click `start-landwise.bat`.
5. Open `http://localhost:5174`.

This version intentionally uses port **5174** so an older frontend still running on port 5173 cannot appear by mistake.

## Demo login

- Email: `researcher@demo.gov`
- Password: `demo123`

## AI search

Add your key inside `backend/.env`:

```env
GROQ_API_KEY=your_actual_key_here
```

Never commit or share that file.
