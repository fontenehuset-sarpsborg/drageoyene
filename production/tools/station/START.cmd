@echo off
setlocal
title Dragon Isles - Blender
set "mode=start"
if /i "%~1"=="menu" set "mode=menu"
pushd "%~dp0" || exit /b 1
if not exist "worker.py" goto unpack
if not exist "render.py" goto unpack
py -3 -I -c "import sys; sys.exit(sys.version_info < (3,11))" >nul 2>&1
if not errorlevel 1 goto launcher
for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*" "%ProgramFiles%\Python3*" "%LOCALAPPDATA%\Python\pythoncore-3*") do (
  if exist "%%~fD\python.exe" (
    "%%~fD\python.exe" -I -c "import sys; sys.exit(sys.version_info < (3,11))" >nul 2>&1
    if not errorlevel 1 (
      "%%~fD\python.exe" -I "%~dp0worker.py" %mode%
      goto finish
    )
  )
)
python -I -c "import sys; sys.exit(sys.version_info < (3,11))" >nul 2>&1
if errorlevel 1 goto missing
python -I "%~dp0worker.py" %mode%
goto finish
:launcher
py -3 -I "%~dp0worker.py" %mode%
goto finish
:missing
echo Finner ikke Python 3.11 eller nyere. Sjekk Python-installasjonen.
goto finish
:unpack
echo Pakk ut hele ZIP-filen med Pakk ut alle. Aapne START i mappen etterpaa.
:finish
popd
pause
