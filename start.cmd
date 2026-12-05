@echo off
rem Double-click to run Apex Mobile locally. Uses the bundled Node in .node\ if Node is not installed.
cd /d "%~dp0"
set "NODE=node"
if exist "%~dp0.node\node.exe" (
  set "NODE=%~dp0.node\node.exe"
  set "PATH=%~dp0.node;%PATH%"
)
if not exist "node_modules\vite\package.json" (
  echo Installing dependencies...
  call npm.cmd install --no-audit --no-fund
)
echo Starting Apex Mobile at http://localhost:5178
"%NODE%" node_modules\vite\bin\vite.js --port 5178 --open
pause
