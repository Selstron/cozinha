@echo off
REM Volta a ativar tudo o que desativar-apps.bat desligou.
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
adb shell pm enable com.google.android.youtube
adb shell pm enable com.google.android.apps.youtube.music
adb shell pm enable com.google.android.apps.youtube.kids
adb shell pm enable com.google.android.videos
adb shell pm enable com.google.android.music
adb shell pm enable com.google.android.apps.docs
adb shell pm enable com.google.android.apps.docs.editors.docs
adb shell pm enable com.google.android.apps.docs.editors.sheets
adb shell pm enable com.google.android.apps.docs.editors.slides
adb shell pm enable com.google.android.apps.photos
adb shell pm enable com.google.android.gm
adb shell pm enable com.google.android.apps.maps
adb shell pm enable com.google.android.apps.tachyon
adb shell pm enable com.google.android.calendar
adb shell pm enable com.google.android.apps.magazines
adb shell pm enable com.google.android.apps.books
adb shell pm enable com.google.android.apps.subscriptions.red
adb shell pm enable com.google.android.apps.wellbeing
adb shell pm enable com.google.android.apps.googleassistant
adb shell pm enable com.google.android.googlequicksearchbox
adb shell pm enable com.google.android.feedback
adb shell pm enable com.google.android.keep
adb shell pm enable com.google.ar.lens
adb shell pm enable com.google.android.apps.kids.home
adb shell pm enable com.netflix.mediaclient
adb shell pm enable com.netflix.partner.activation
adb shell pm enable com.microsoft.office.officehubrow
adb shell pm enable com.microsoft.skydrive
adb shell pm enable com.microsoft.office.outlook
adb shell pm enable com.facebook.katana
adb shell pm enable com.facebook.appmanager
adb shell pm enable com.facebook.system
adb shell pm enable com.facebook.services
adb shell pm enable com.amazon.mShop.android.shopping
adb shell pm enable com.amazon.kindle
adb shell pm enable com.booking
adb shell pm enable com.spotify.music
adb shell pm enable com.skype.raider
adb shell pm enable com.microsoft.bing.wallpapers
adb shell pm enable com.tblenovo.lenovotips
adb shell pm enable com.tblenovo.whatsnewclient
adb shell pm enable com.tblenovo.smartiot
adb shell pm enable com.lenovo.ue.device
adb shell pm enable com.lenovo.dsa
adb shell pm enable com.lenovo.lsf
adb shell pm enable com.lenovo.lsf.device
adb shell pm enable com.lenovo.screenassistant
adb shell pm enable com.motorola.demo
adb shell pm enable com.android.wantjoin.childmode.ctrl
adb shell pm enable com.google.android.marvin.talkback
adb shell pm enable com.google.android.apps.restore
adb shell pm enable com.google.android.gms.location.history
adb shell pm enable com.google.android.apps.work.oobconfig
adb shell pm enable com.caf.fmradio
adb shell pm enable com.android.soundrecorder
adb shell pm enable com.android.dreams.phototable
adb shell pm enable com.android.wallpaper.livepicker
adb shell pm enable com.dsi.ant.server
adb shell pm enable com.android.egg
echo Terminado. Reinicie o tablet.
pause
