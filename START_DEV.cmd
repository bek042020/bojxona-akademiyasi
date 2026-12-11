@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 goto node_missing
node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit(major<22||(major===22&&minor<13)?1:0)"
if errorlevel 1 goto node_old
where npm.cmd >nul 2>&1
if errorlevel 1 goto npm_missing
if not exist "node_modules\" (
  echo Paketlar o'rnatilmoqda. Birinchi o'rnatishda internet kerak.
  call npm.cmd ci
  if errorlevel 1 goto install_failed
)
echo Tahrirlash rejimi ishga tushmoqda. To'xtatish uchun Ctrl+C bosing.
call npm.cmd run dev -- --open
if errorlevel 1 pause
exit /b

:node_missing
echo Node.js topilmadi. https://nodejs.org/ saytidan Node.js 22.13 yoki yangiroq versiyani o'rnating.
pause
exit /b 1

:node_old
echo Node.js 22.13 yoki yangiroq versiya kerak.
node --version
pause
exit /b 1

:npm_missing
echo npm.cmd topilmadi. Node.js o'rnatmasini tekshiring va terminalni qayta oching.
pause
exit /b 1

:install_failed
echo Paketlarni o'rnatish yakunlanmadi. Yuqoridagi xato matnini tekshiring.
echo Internetni tekshirgach loyiha papkasida npm.cmd ci buyrug'ini takrorlashingiz mumkin.
pause
exit /b 1
