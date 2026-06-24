# merge-to-master.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Merge a per-run leads CSV into the master, de-duplicating by domain || normalized company name.
param(
  [Parameter(Mandatory=$true)][string]$NewCsv,
  [Parameter(Mandatory=$true)][string]$Master
)
$ErrorActionPreference = 'Stop'

function Get-Key($row) {
  $url = "$($row.website)".ToLower()
  $m = [regex]::Match($url, '^(?:https?://)?(?:www\.)?([^/]+)')
  if ($m.Success -and $m.Groups[1].Value) { return $m.Groups[1].Value }
  return ("$($row.companyName)".ToLower() -replace '[^a-z0-9]', '')
}

$newRows = @(Import-Csv -Path $NewCsv -Encoding UTF8)
$existing = @()
if (Test-Path $Master) { $existing = @(Import-Csv -Path $Master -Encoding UTF8) }

$seen = @{}
foreach ($r in $existing) { $seen[(Get-Key $r)] = $true }

$added = 0
$toAppend = foreach ($r in $newRows) {
  $k = Get-Key $r
  if ($k -and -not $seen.ContainsKey($k)) { $seen[$k] = $true; $added++; $r }
}

$all = @($existing) + @($toAppend)
$all | Export-Csv -Path $Master -NoTypeInformation -Encoding UTF8
Write-Host "Added $added new; master now has $($all.Count): $Master"
