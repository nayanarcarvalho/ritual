@echo off
cd /d "%~dp0"
echo ==============================================================
echo  Ritual em http://localhost:8080
echo  USE SEMPRE ESTA MESMA PORTA: seus dados ficam ligados a este endereco.
echo  Para encerrar, feche esta janela.
echo ==============================================================
start "" http://localhost:8080
py -m http.server 8080 --bind 127.0.0.1 2>nul
if errorlevel 1 python -m http.server 8080 --bind 127.0.0.1
if errorlevel 1 (
  echo.
  echo Python nao encontrado. Instale em python.org ^(marque "Add Python to PATH"^) ou veja o LEIA-ME.md.
  pause
)
