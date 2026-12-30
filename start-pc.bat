@echo off
cd /d %~dp0
set PORT=3001
echo OFF ISHLE starting on http://localhost:3001
node server.js
pause
