@echo off
REM Segunda ronda: apps Lenovo, Skype e extras (reversivel com reativar-apps.bat)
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
echo com.skype.raider
adb shell pm disable-user --user 0 com.skype.raider
echo com.microsoft.bing.wallpapers
adb shell pm disable-user --user 0 com.microsoft.bing.wallpapers
echo com.tblenovo.lenovotips
adb shell pm disable-user --user 0 com.tblenovo.lenovotips
echo com.tblenovo.whatsnewclient
adb shell pm disable-user --user 0 com.tblenovo.whatsnewclient
echo com.tblenovo.smartiot
adb shell pm disable-user --user 0 com.tblenovo.smartiot
echo com.lenovo.ue.device
adb shell pm disable-user --user 0 com.lenovo.ue.device
echo com.lenovo.dsa
adb shell pm disable-user --user 0 com.lenovo.dsa
echo com.lenovo.lsf
adb shell pm disable-user --user 0 com.lenovo.lsf
echo com.lenovo.lsf.device
adb shell pm disable-user --user 0 com.lenovo.lsf.device
echo com.lenovo.screenassistant
adb shell pm disable-user --user 0 com.lenovo.screenassistant
echo com.motorola.demo
adb shell pm disable-user --user 0 com.motorola.demo
echo com.android.wantjoin.childmode.ctrl
adb shell pm disable-user --user 0 com.android.wantjoin.childmode.ctrl
echo com.google.android.marvin.talkback
adb shell pm disable-user --user 0 com.google.android.marvin.talkback
echo com.google.android.apps.restore
adb shell pm disable-user --user 0 com.google.android.apps.restore
echo com.google.android.gms.location.history
adb shell pm disable-user --user 0 com.google.android.gms.location.history
echo com.google.android.apps.work.oobconfig
adb shell pm disable-user --user 0 com.google.android.apps.work.oobconfig
echo com.caf.fmradio
adb shell pm disable-user --user 0 com.caf.fmradio
echo com.android.soundrecorder
adb shell pm disable-user --user 0 com.android.soundrecorder
echo com.android.dreams.phototable
adb shell pm disable-user --user 0 com.android.dreams.phototable
echo com.android.wallpaper.livepicker
adb shell pm disable-user --user 0 com.android.wallpaper.livepicker
echo com.dsi.ant.server
adb shell pm disable-user --user 0 com.dsi.ant.server
echo com.android.egg
adb shell pm disable-user --user 0 com.android.egg
echo.
echo Terminado. Reinicie o tablet.
pause
