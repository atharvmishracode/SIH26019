@echo off
setlocal
cd /d "%~dp0backend"

where py >nul 2>nul
if not errorlevel 1 (
  set "PYTHON_CMD=py -3"
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python was not found. Install Python 3.11 or 3.12 first.
    pause
    exit /b 1
  )
  set "PYTHON_CMD=python"
)

if not exist "venv\Scripts\python.exe" (
  echo Creating backend\venv...
  %PYTHON_CMD% -m venv venv
  if errorlevel 1 goto :failed
)

echo Installing backend packages...
"venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto :failed

if not exist ".env" copy ".env.example" ".env" >nul

echo Preparing the demo database...
"venv\Scripts\python.exe" seed.py
if errorlevel 1 goto :failed

echo.
echo Backend setup is complete.
pause
exit /b 0

:failed
echo.
echo Setup failed. Read the error above.
pause
exit /b 1

