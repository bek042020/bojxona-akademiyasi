@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 goto node_missing
node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit(major<22||(major===22&&minor<13)?1:0)"
if errorlevel 1 goto node_old
if not exist "dist\index.html" goto build_missing
echo Bojxona Akademiyasi ishga tushmoqda...
echo Server tayyor bo'lgach brauzer ochiladi.
echo To'xtatish uchun Ctrl+C bosing. Ushbu oynani ochiq qoldiring.
node scripts\serve-built.mjs --open
if errorlevel 1 pause
exit /b

:node_missing
echo Node.js topilmadi. https://nodejs.org/ saytidan Node.js 22.13 yoki yangiroq versiyani o'rnating.
echo O'rnatgach ushbu faylni qayta oching.
pause
exit /b 1

:node_old
echo Node.js versiyasi eskirgan. Node.js 22.13 yoki yangiroq versiya kerak.
node --version
pause
exit /b 1

:build_missing
echo dist\index.html topilmadi. Arxivni to'liq chiqaring.
echo Manba kodidan yaratish uchun: npm ci, so'ng npm run build.
pause
exit /b 1
