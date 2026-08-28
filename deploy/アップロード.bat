@echo off
chcp 65001 >nul
rem BONSAI KITCHEN → お名前.com アップロード ランチャー
rem このファイルをダブルクリックすると upload-onamae.ps1 が起動します。
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0upload-onamae.ps1"
