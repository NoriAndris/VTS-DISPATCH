# push.ps1 - commit every change in this folder and upload it to GitHub
Set-Location $PSScriptRoot

# Find Git even if it is missing from PATH
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    $env:Path += ";C:\Program Files\Git\cmd"
}

function Stop-OnError($step) {
    if ($LASTEXITCODE -ne 0) {
        Write-Host "$step failed. Nothing more was done." -ForegroundColor Red
        exit 1
    }
}

git add -A
Stop-OnError "Adding files"

git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    Write-Host "Changes to upload (A = added, M = changed, D = deleted):"
    git status --short

    $message = Read-Host "Describe the change (Enter for a default message)"
    if (-not $message) {
        $message = "Update $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    }

    git commit -m $message
    Stop-OnError "Commit"
}

# Get anything that was changed on GitHub first
git pull --rebase origin main
if ($LASTEXITCODE -ne 0) {
    git rebase --abort 2>$null
    Write-Host "Could not combine with the changes on GitHub. Nothing was uploaded." -ForegroundColor Red
    exit 1
}

git push -u origin main
Stop-OnError "Upload"

Write-Host "Done. GitHub is up to date." -ForegroundColor Green