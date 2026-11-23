@echo off
title Raheem Burger Development Server
echo ===================================================
echo Starting Raheem Burger Website...
echo ===================================================
echo.
start http://localhost:5173/
call npx vite --port 5173 --host 0.0.0.0
pause
