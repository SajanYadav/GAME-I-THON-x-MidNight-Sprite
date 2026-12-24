@echo off
cd /d "%~dp0"
echo Installing required packages (first run only)...
call npm install
if errorlevel 1 (
  echo Package installation failed. Check your internet connection and Node.js/npm installation.
  pause
  exit /b 1
)
start "FROSTBITES Game" http://localhost:3000
npm start
pause
