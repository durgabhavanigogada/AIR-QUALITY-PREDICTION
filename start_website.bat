@echo off
title Air Quality Prediction ML Website
echo ===================================================
echo   Air Quality Prediction Using Machine Learning
echo   Starting Local Development Server...
echo ===================================================
cd /d "%~dp0"
set PATH=C:\Users\ASUS\AppData\Local\Programs\nodejs;%PATH%
start http://localhost:3000
npm run dev
pause
