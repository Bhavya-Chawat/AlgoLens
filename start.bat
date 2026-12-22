@echo off
setlocal
cd /d "%~dp0"

node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit(major>22 || (major===22 && minor>=13) ? 0 : 1)"
if errorlevel 1 (
    echo Install Node.js 22.13 or newer from https://nodejs.org
    pause
    exit /b 1
)

for %%P in (3000 5173) do (
    netstat -ano | findstr /R /C:":%%P .*LISTENING" >nul
    if not errorlevel 1 (
        echo Port %%P is in use. Close the previous server before starting AlgoLens.
        pause
        exit /b 1
    )
)

for %%D in (backend frontend) do (
    pushd %%D
    call npm ls --depth=0 >nul 2>nul
    if errorlevel 1 (
        echo Installing %%D dependencies...
        call npm ci --no-audit --no-fund
        if errorlevel 1 (
            popd
            echo Installation failed. Check npm registry access and retry.
            pause
            exit /b 1
        )
    )
    popd
)

:: Java and C++ run in a Docker sandbox; Python and JavaScript do not need it
docker info >nul 2>nul
if errorlevel 1 (
    echo.
    echo [Note] Docker is not running or not installed. Python and JavaScript work without it.
    echo        For Java and C++ install and start Docker Desktop, then run them from the app.
    echo.
)

echo Starting AlgoLens...
where wt >nul 2>nul
if errorlevel 1 (
    start "AlgoLens Backend" /d "%~dp0backend" cmd /k "npm start"
    start "AlgoLens Frontend" /d "%~dp0frontend" cmd /k "npm run dev"
) else (
    wt -d "%~dp0backend" cmd /k "title AlgoLens Backend && npm start" ; new-tab -d "%~dp0frontend" cmd /k "title AlgoLens Frontend && npm run dev"
)

echo.
echo ========================================================
echo AlgoLens is starting up!
echo App:         http://localhost:5173
echo Backend API: http://localhost:3000  (this computer only)
echo ========================================================
echo You can close this window at any time.
