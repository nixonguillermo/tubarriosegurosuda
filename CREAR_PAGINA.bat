@echo off
setlocal
title CREAR PAGINA IONIC - no cerrar esta ventana
set "BASE=%~dp0"
set "PATH=%BASE%node-portable;%PATH%"

echo ======================================
echo   CREAR PAGINA IONIC
echo ======================================
echo.

if not exist "%BASE%node-portable\node.exe" goto :sin_node
echo [OK] Encontrado node-portable.
goto :hay_node

:sin_node
echo [ERROR] No se encontro node-portable en esta carpeta.
echo Asegurate de que la carpeta plugandplay este completa en el USB.
echo.
pause
goto :fin

:hay_node
echo [PASO] Verificando ionic...
call "%BASE%node-portable\ionic.cmd" --version
if errorlevel 1 goto :sin_ionic
echo [OK] Ionic funciona.
goto :pedir_nombre

:sin_ionic
echo [ERROR] Ionic no funciona. Revisa que exista node-portable.
echo.
pause
goto :fin

:pedir_nombre
echo.
set "pagina="
set /p pagina=Escribe el nombre de la pagina, ejemplo compras:
if "%pagina%"=="" goto :sin_nombre
goto :crear

:sin_nombre
echo [ERROR] No escribiste un nombre.
echo.
pause
goto :fin

:crear
echo Creando pagina %pagina% ...
cd /d "%BASE%miApp"
call "%BASE%node-portable\ionic.cmd" generate page %pagina%
echo.
echo [RESULTADO] Proceso terminado para %pagina%.
echo Verifica la carpeta src/app/%pagina% dentro de miApp.
echo.
pause

:fin
endlocal
pause
