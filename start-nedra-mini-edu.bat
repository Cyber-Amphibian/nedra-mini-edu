@echo off
rem Starts Nedra Mini Edu. Open Nedra Mini first if you want AI answers.
cd /d "%~dp0"
where py >nul 2>nul && (py serve.py) || (python serve.py)
pause
