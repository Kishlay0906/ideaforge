@echo off
echo ===================================================
echo             Starting IdeaForge AI SaaS
echo ===================================================
echo.

REM Check if frontend node_modules exist
if not exist "frontend\node_modules\" (
    echo [System] Installing frontend dependencies...
    cd frontend && call npm install && cd ..
)

REM Check if backend requirements are installed
echo [System] Checking backend virtual environment / dependencies...
if not exist "backend\venv\" (
    echo [System] Creating Python virtual environment...
    python -m venv backend\venv
)
call backend\venv\Scripts\activate
pip install -r backend\requirements.txt

REM Run DB sync
echo [System] Synchronizing database...
cd frontend
call npx prisma db push
cd ..

echo.
echo ===================================================
echo [System] Starting FastAPI Backend on http://localhost:8000
echo [System] Starting Next.js Frontend on http://localhost:3000
echo ===================================================
echo.

start cmd /k "backend\venv\Scripts\activate && cd backend && uvicorn main:app --reload --port 8000"
start cmd /k "cd frontend && npm run dev"

echo [System] Servers are starting up in separate windows.
echo [System] Open http://localhost:3000 in your browser.
pause
