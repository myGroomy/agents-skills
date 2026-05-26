@echo off
echo ========================================
echo Agent Skills Repository - Quick Start
echo ========================================
echo.

echo Step 1: Installing dependencies...
cd skill-repo
call npm install
if errorlevel 1 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)

echo.
echo Step 2: Building MCP server...
call npm run build
if errorlevel 1 (
    echo ERROR: Build failed
    pause
    exit /b 1
)

echo.
echo ========================================
echo SUCCESS! MCP Server is ready.
echo ========================================
echo.
echo Next steps:
echo 1. Push this folder to GitHub (see SETUP.md)
echo 2. Update GitHub URL in skill-repo/src/index.ts
echo 3. Rebuild: cd skill-repo ^&^& npm run build
echo 4. Add to Claude Desktop config
echo.
echo To test the server now:
echo   npx @modelcontextprotocol/inspector node dist/index.js
echo.
pause
