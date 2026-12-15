@echo off
setlocal
title USB PLUG AND PLAY - IONIC - no cerrar
set "BASE=%~dp0"
set "PATH=%BASE%node-portable;%PATH%"

echo ======================================
echo   USB PLUG AND PLAY - IONIC
echo ======================================
echo.

if not exist "%BASE%node-portable\node.exe" goto :sin_node
echo [OK] Encontrado node-portable.
goto :ok_node

:sin_node
echo [ERROR] No se encontro node-portable.
echo Copia la carpeta node-portable dentro de esta carpeta.
echo.
pause
goto :fin

:ok_node
if not exist "%BASE%miApp\package.json" goto :sin_app
cd /d "%BASE%miApp"
echo [PASO] Iniciando la app...
echo Abre tu navegador en: http://localhost:4200
echo Para detener presiona Ctrl+C
echo.
call "%BASE%node-portable\npm.cmd" start
echo.
echo [FIN] El servidor se detuvo.
pause
goto :fin

:sin_app
echo [ERROR] No se encontro la carpeta miApp.
echo Verifica que el USB este completo.
echo.
pause
goto :fin

:fin
endlocal
pause
