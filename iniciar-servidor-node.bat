@echo off
cd /d "%~dp0"
echo Ritual em http://localhost:8080  (use sempre esta mesma porta)
npx --yes serve -l 8080 .
pause
