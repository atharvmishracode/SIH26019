@echo off
setlocal
cd /d "%~dp0"

if not exist "backend\venv\Scripts\python.exe" (
  echo Run setup-backend.bat first.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Run npm install in this folder first.
  pause
  exit /b 1
)

start "LANDWISE Backend" cmd /k "cd /d ""%~dp0backend"" && venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000"
start "LANDWISE Exact Frontend" cmd /k "cd /d ""%~dp0"" && npm run dev:windows"

echo Starting your uploaded frontend on port 5174.
echo The separate port prevents the older LANDWISE frontend on 5173 from appearing.
timeout /t 5 >nul
start "" http://localhost:5174
exit /b 0

