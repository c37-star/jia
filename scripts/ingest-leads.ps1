# ingest-leads.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Convert a workflow leads JSON into a dated CSV (correct column order + foundDate),
# then merge it into the master via merge-to-master.ps1.
# NOTE: pass real (possibly non-ASCII) output paths at call time; do NOT hardcode them here.
param(
  [Parameter(Mandatory=$true)][string]$LeadsJson,
  [string]$OutDir  = (Join-Path $env:USERPROFILE 'leads-output'),
  [string]$Master  = '',
  [string]$DateStr = (Get-Date -Format 'yyyyMMdd')
)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $Master) { $Master = Join-Path $OutDir 'overseas-leads-master.csv' }

$cols = @('customerType','companyName','country','city','website',
  'decisionMakerContact','email','emailType','whatsapp',
  'contactName','contactTitle',
  'mainProducts','equipmentVoltageLevel','equipmentTypeGuess',
  'companySize','foundedYear','marketCoverage','industryStanding',
  'matchScore','matchReason',
  'followUpStatus','followUpCount','lastFollowUpDate','followUpHistory',
  'sourceUrl','notes','foundDate')

$data = Get-Content -Path $LeadsJson -Raw -Encoding UTF8 | ConvertFrom-Json
$leads = @($data.leads)
if ($leads.Count -eq 0) { throw "No 'leads' array in $LeadsJson" }

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Force -Path $OutDir | Out-Null }
$dated = Join-Path $OutDir ("overseas-leads-$DateStr.csv")

$rows = foreach ($l in $leads) {
  $o = [ordered]@{}
  foreach ($c in $cols) {
    if ($c -eq 'foundDate') { $o[$c] = $DateStr }
    else { $o[$c] = "$($l.$c)" }
  }
  [pscustomobject]$o
}
$rows | Export-Csv -Path $dated -NoTypeInformation -Encoding UTF8

& (Join-Path $here 'merge-to-master.ps1') -NewCsv $dated -Master $Master
Write-Host "Ingested $($rows.Count) leads -> $dated"
