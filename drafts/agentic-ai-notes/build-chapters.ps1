<#
.SYNOPSIS
  Scan every .md under drafts/agentic-ai-notes and rebuild chapters.json (the reader's table of contents).

.DESCRIPTION
  - Groups = the root folder + each sub folder (sorted by name). assets/ and folders starting with _ or . are skipped.
  - Existing entries keep their custom title / badge and their order; new files are appended to their group
    (README.md first, then by file name); files that no longer exist are dropped.
  - The script file is kept ASCII-only on purpose (Windows PowerShell 5.1 reads BOM-less scripts as ANSI).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File drafts/agentic-ai-notes/build-chapters.ps1
#>
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$manifestPath = Join-Path $root 'chapters.json'
$utf8 = New-Object System.Text.UTF8Encoding($false)

# Full-width punctuation written as escapes to keep this file ASCII.
$colon = '[\uFF1A:\uFF5C|]'          # full-width colon / vertical bar
$parenTail = '\uFF08[^\uFF08\uFF09]*\uFF09$'  # trailing full-width (...)
$topicPrefix = '^\u4E3B\u984C\s*\d+\s*[\uFF1A:]\s*'  # "Topic N:" prefix in Chinese

function Get-Heading([string]$path) {
  foreach ($line in [IO.File]::ReadAllLines($path, $utf8)) {
    if ($line -match '^#\s+(.+)$') { return $Matches[1].Trim() }
  }
  return [IO.Path]::GetFileNameWithoutExtension($path)
}

function Get-ShortTitle([string]$heading) {
  $t = ($heading -replace $parenTail, '') -replace $topicPrefix, ''
  if ($t -match "^(.{4,}?)$colon") { $t = $Matches[1] }
  return $t.Trim()
}

function Get-RelPath([string]$fullPath) {
  return $fullPath.Substring($root.Length + 1).Replace('\', '/')
}

# ---------- previous manifest (to keep custom titles / badges / order) ----------
$old = $null
$oldEntries = @{}
$oldOrder = @{}
if (Test-Path $manifestPath) {
  $old = [IO.File]::ReadAllText($manifestPath, $utf8) | ConvertFrom-Json
  $i = 0
  foreach ($g in @($old.groups)) {
    foreach ($c in @($g.chapters)) { $oldEntries[$c.file] = $c; $oldOrder[$c.file] = $i; $i++ }
  }
}
$oldGroups = @{}
if ($old) { foreach ($g in @($old.groups)) { $oldGroups[$g.id] = $g } }

# ---------- scan ----------
$folders = @(@{ id = 'root'; path = $root; recurse = $false })
Get-ChildItem $root -Directory | Where-Object { $_.Name -notmatch '^(assets|_|\.)' } | Sort-Object Name | ForEach-Object {
  $folders += @{ id = $_.Name; path = $_.FullName; recurse = $true }
}

$groups = @()
foreach ($f in $folders) {
  $files = Get-ChildItem $f.path -Filter *.md -File -Recurse:$f.recurse |
    Where-Object { $_.FullName -notmatch '\\(assets|_[^\\]*)\\' }
  if (-not $files) { continue }

  $sorted = $files | Sort-Object `
    @{ Expression = { if ($oldOrder.ContainsKey((Get-RelPath $_.FullName))) { $oldOrder[(Get-RelPath $_.FullName)] } else { [int]::MaxValue } } },
    @{ Expression = { if ($_.Name -eq 'README.md') { 0 } else { 1 } } },
    @{ Expression = { Get-RelPath $_.FullName } }

  $chapters = @()
  foreach ($file in $sorted) {
    $rel = Get-RelPath $file.FullName
    $prev = $oldEntries[$rel]
    $entry = [ordered]@{
      id    = $rel -replace '\.md$', ''
      title = if ($prev -and $prev.title) { $prev.title } else { Get-ShortTitle (Get-Heading $file.FullName) }
      file  = $rel
    }
    if ($prev -and $prev.badge) { $entry.badge = $prev.badge }
    $chapters += $entry
  }

  $readme = Join-Path $f.path 'README.md'
  $groupTitle = if ($oldGroups.ContainsKey($f.id)) { $oldGroups[$f.id].title }
                elseif (Test-Path $readme) { Get-ShortTitle (Get-Heading $readme) }
                else { $f.id }
  $groups += [ordered]@{ id = $f.id; title = $groupTitle; chapters = $chapters }
}

$manifest = [ordered]@{
  title     = if ($old -and $old.title) { $old.title } else { 'Agentic AI' }
  subtitle  = if ($old -and $old.subtitle) { $old.subtitle } else { '' }
  updatedAt = (Get-Date -Format 'yyyy-MM-dd')
  groups    = $groups
}

[IO.File]::WriteAllText($manifestPath, ($manifest | ConvertTo-Json -Depth 6), $utf8)
$count = ($groups | ForEach-Object { $_.chapters.Count } | Measure-Object -Sum).Sum
Write-Host "chapters.json updated: $($groups.Count) groups, $count chapters"
