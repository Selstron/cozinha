@echo off
REM Cria lista-apps.txt com todas as apps do tablet, para rever com o Claude.
cd /d "%~dp0"
REM Usa o adb em C:\platform-tools; se nao existir, descarrega-o da Google.
if not exist "C:\platform-tools\adb.exe" (
  echo A descarregar o adb da Google para C:\platform-tools ...
  curl.exe -L -o "%TEMP%\platform-tools.zip" https://dl.google.com/android/repository/platform-tools-latest-windows.zip
  tar.exe -xf "%TEMP%\platform-tools.zip" -C C:\
)
if not exist "C:\platform-tools\adb.exe" (
  echo Nao foi possivel instalar o adb. Veja o guia, passo 4.2.
  pause
  exit /b
)
set "PATH=C:\platform-tools;%PATH%"
adb devices
pause
adb shell pm list packages -s > lista-apps-sistema.txt
adb shell pm list packages -3 > lista-apps-instaladas.txt
adb shell pm list packages -d > lista-apps-desativadas.txt
echo Feito. Envie os ficheiros lista-apps-*.txt ao Claude.
pause
