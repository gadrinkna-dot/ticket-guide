@echo off
chcp 65001 >nul
cd /d "%~dp0"
set NEXT_PUBLIC_BASE_PATH=/ticket-guide
set NEXT_PUBLIC_SITE_URL=https://gadrinkna-dot.github.io/ticket-guide

echo.
echo ============================================
echo   กำลังอัปเดตเว็บ กดบัตรคอนเสิร์ตให้ได้จริง
echo ============================================
echo.

echo [1/4] สร้างไฟล์เว็บใหม่...
call npm run build
if errorlevel 1 goto fail

echo.
echo [2/4] บันทึกโค้ดขึ้น GitHub...
git add -A
git commit -m "อัปเดตเนื้อหา %date% %time%" >nul 2>&1
git push origin main

echo.
echo [3/4] อัปโหลดเว็บขึ้นออนไลน์...
cd out
if exist .git rmdir /s /q .git
git init -b gh-pages -q
git add -A
git -c user.name="gadrinkna-dot" -c user.email="gadrinkna@gmail.com" commit -q -m "Deploy %date%"
git push --force https://github.com/gadrinkna-dot/ticket-guide.git gh-pages
cd ..

echo.
echo [4/4] เสร็จแล้ว
echo.
echo เว็บ: https://gadrinkna-dot.github.io/ticket-guide/
echo รอประมาณ 1-2 นาที เนื้อหาใหม่จะขึ้น
echo.
pause
exit /b 0

:fail
echo.
echo เกิดข้อผิดพลาดตอน build กรุณาเช็กข้อความด้านบน
echo.
pause
exit /b 1
