<#
.SYNOPSIS
  Commit only one drafts topic folder and push the current branch, ignoring everything else in the working tree.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File drafts/commit-topic.ps1 -Topic gaming-hardware-notes -Message "add mockup v1"
  -> commit message: "feat(gaming-hardware-notes): add mockup v1" (and pushes to origin)

.NOTES
  - Refuses to run on main (main is publish-only).
  - Uses "git commit -- <path>" so files staged elsewhere are NOT included.
  - drafts/**/assets/ stays excluded by .gitignore.
  - Pass -NoPush if you want to commit locally without pushing.
#>
param(
  [Parameter(Mandatory = $true)][string]$Topic,
  [Parameter(Mandatory = $true)][string]$Message,
  [ValidateSet('feat', 'fix', 'chore', 'docs', 'style')][string]$Type = 'feat',
  [switch]$NoPush
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

$topicPath = "drafts/$Topic"
if (-not (Test-Path $topicPath -PathType Container)) {
  $available = (Get-ChildItem drafts -Directory | Where-Object { $_.Name -notlike '_*' }).Name -join ', '
  throw "Topic folder '$topicPath' not found. Available: $available"
}

$branch = (git branch --show-current).Trim()
if ($branch -eq 'main') {
  throw "Refusing to commit drafts on 'main'. Switch to a working branch first."
}

git add -- $topicPath
if ($LASTEXITCODE -ne 0) { throw "git add failed for $topicPath" }

$staged = git diff --cached --name-only -- $topicPath
if (-not $staged) {
  Write-Host "Nothing to commit in $topicPath."
  exit 0
}

git commit -m "$Type($Topic): $Message" -- $topicPath
if ($LASTEXITCODE -ne 0) { throw "git commit failed for $topicPath" }

if (-not $NoPush) {
  git push -u origin $branch
  if ($LASTEXITCODE -ne 0) { throw "git push failed for branch '$branch'" }
}

Write-Host ""
if ($NoPush) {
  Write-Host "Committed on branch '$branch' (push skipped):"
} else {
  Write-Host "Committed and pushed to 'origin/$branch':"
}
git show --stat --oneline HEAD
