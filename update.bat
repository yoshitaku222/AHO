@echo off
setlocal
cd /d "%~dp0" || goto fail
set "branch="
for /f "delims=" %%B in ('git branch --show-current') do set "branch=%%B"
if not "%branch%"=="main" (
  echo Switch to the main branch first.
  goto fail
)
git diff --cached --quiet
if errorlevel 1 (
  echo Please review and commit any staged changes first.
  goto fail
)
git fetch origin main || goto fail
git merge-base --is-ancestor FETCH_HEAD HEAD
if errorlevel 1 (
  echo Your branch is behind GitHub. Sync main first.
  goto fail
)

echo Pending commits and game files:
git --no-pager log --oneline FETCH_HEAD..HEAD || goto fail
git status --short -uall -- index.html art/ update.bat || goto fail
choice /c YN /m "Commit game changes and push main to GitHub for publication"
if not "%errorlevel%"=="1" exit /b 0

git add -A -- index.html art/ update.bat || goto fail
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Update INFINITE CHAOS" || goto fail
)
git push origin main || goto fail
echo GitHub is up to date.
pause
exit /b 0

:fail
echo Update stopped. Check the message above.
pause
exit /b 1
