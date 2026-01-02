@echo off
echo 🚀 Starting Microfrontend Development Environment...

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js ^>= 18.0.0
    pause
    exit /b 1
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm run install:all
)

REM Start all microfrontends
echo 🔄 Starting all microfrontends...
call npm run dev

pause
