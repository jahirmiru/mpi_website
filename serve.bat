@echo off
echo ============================================
echo  BUET Iftar 2026 Dashboard - Local Server
echo ============================================
echo.

REM ── Kill anything already using port 8080 ──────────────────────
echo Checking for processes on port 8080...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8080 " ^| findstr "LISTENING"') do (
    echo Killing process %%a on port 8080...
    taskkill /PID %%a /F >nul 2>&1
)
echo Port 8080 is free.
echo.

echo Starting server at http://localhost:8080
echo Open your browser and go to: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Try Python 3 first
where python >nul 2>&1
if %errorlevel% == 0 (
    echo [Python found] Starting python -m http.server 8080 ...
    python -m http.server 8080
    goto :done
)

REM Try Python launcher (py)
where py >nul 2>&1
if %errorlevel% == 0 (
    echo [Python launcher found] Starting py -m http.server 8080 ...
    py -m http.server 8080
    goto :done
)

REM Try npx serve (Node.js)
where npx >nul 2>&1
if %errorlevel% == 0 (
    echo [Node.js found] Starting npx serve -l 8080 ...
    npx serve -l 8080 .
    goto :done
)

echo.
echo ERROR: Could not start server. Neither Python nor Node.js was found.
echo Please install Python 3 from https://python.org
echo Or install Node.js from https://nodejs.org and run: npx serve .
echo.
pause

:done
