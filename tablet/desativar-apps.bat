@echo off
REM Desativa (de forma reversivel) apps desnecessarias no tablet.
REM Para desfazer, use reativar-apps.bat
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
echo.
echo Se o tablet nao aparecer acima como "device", aceite o pedido no ecra do tablet e volte a correr.
pause
echo com.google.android.youtube
adb shell pm disable-user --user 0 com.google.android.youtube
echo com.google.android.apps.youtube.music
adb shell pm disable-user --user 0 com.google.android.apps.youtube.music
echo com.google.android.apps.youtube.kids
adb shell pm disable-user --user 0 com.google.android.apps.youtube.kids
echo com.google.android.videos
adb shell pm disable-user --user 0 com.google.android.videos
echo com.google.android.music
adb shell pm disable-user --user 0 com.google.android.music
echo com.google.android.apps.docs
adb shell pm disable-user --user 0 com.google.android.apps.docs
echo com.google.android.apps.docs.editors.docs
adb shell pm disable-user --user 0 com.google.android.apps.docs.editors.docs
echo com.google.android.apps.docs.editors.sheets
adb shell pm disable-user --user 0 com.google.android.apps.docs.editors.sheets
echo com.google.android.apps.docs.editors.slides
adb shell pm disable-user --user 0 com.google.android.apps.docs.editors.slides
echo com.google.android.apps.photos
adb shell pm disable-user --user 0 com.google.android.apps.photos
echo com.google.android.gm
adb shell pm disable-user --user 0 com.google.android.gm
echo com.google.android.apps.maps
adb shell pm disable-user --user 0 com.google.android.apps.maps
echo com.google.android.apps.tachyon
adb shell pm disable-user --user 0 com.google.android.apps.tachyon
echo com.google.android.calendar
adb shell pm disable-user --user 0 com.google.android.calendar
echo com.google.android.apps.magazines
adb shell pm disable-user --user 0 com.google.android.apps.magazines
echo com.google.android.apps.books
adb shell pm disable-user --user 0 com.google.android.apps.books
echo com.google.android.apps.subscriptions.red
adb shell pm disable-user --user 0 com.google.android.apps.subscriptions.red
echo com.google.android.apps.wellbeing
adb shell pm disable-user --user 0 com.google.android.apps.wellbeing
echo com.google.android.apps.googleassistant
adb shell pm disable-user --user 0 com.google.android.apps.googleassistant
echo com.google.android.googlequicksearchbox
adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox
echo com.google.android.feedback
adb shell pm disable-user --user 0 com.google.android.feedback
echo com.google.android.keep
adb shell pm disable-user --user 0 com.google.android.keep
echo com.google.ar.lens
adb shell pm disable-user --user 0 com.google.ar.lens
echo com.google.android.apps.kids.home
adb shell pm disable-user --user 0 com.google.android.apps.kids.home
echo com.netflix.mediaclient
adb shell pm disable-user --user 0 com.netflix.mediaclient
echo com.netflix.partner.activation
adb shell pm disable-user --user 0 com.netflix.partner.activation
echo com.microsoft.office.officehubrow
adb shell pm disable-user --user 0 com.microsoft.office.officehubrow
echo com.microsoft.skydrive
adb shell pm disable-user --user 0 com.microsoft.skydrive
echo com.microsoft.office.outlook
adb shell pm disable-user --user 0 com.microsoft.office.outlook
echo com.facebook.katana
adb shell pm disable-user --user 0 com.facebook.katana
echo com.facebook.appmanager
adb shell pm disable-user --user 0 com.facebook.appmanager
echo com.facebook.system
adb shell pm disable-user --user 0 com.facebook.system
echo com.facebook.services
adb shell pm disable-user --user 0 com.facebook.services
echo com.amazon.mShop.android.shopping
adb shell pm disable-user --user 0 com.amazon.mShop.android.shopping
echo com.amazon.kindle
adb shell pm disable-user --user 0 com.amazon.kindle
echo com.booking
adb shell pm disable-user --user 0 com.booking
echo com.spotify.music
adb shell pm disable-user --user 0 com.spotify.music
echo.
echo Terminado. Mensagens "Unknown package" sao normais (essa app nao existe neste tablet).
echo Reinicie o tablet.
pause
