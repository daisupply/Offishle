@echo off
rem Starts OFF ISHLE (3001) + 6ixNetworks (its usual port) side by side on this PC.
start "OFF ISHLE" cmd /k "cd /d %~dp0 && set PORT=3001 && node server.js"
start "6ixNetworks" cmd /k "cd /d %~dp0..\6ixnetworks && node server.js"
echo Both starting. Shop: http://localhost:3001
pause
