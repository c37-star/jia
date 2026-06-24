# merge-to-master.tests.ps1  (ASCII-only source for PowerShell 5.1 safety)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$tmp  = Join-Path $env:TEMP ("merge-test-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$master = Join-Path $tmp 'master.csv'
$new    = Join-Path $tmp 'new.csv'

# master already has 1 company (domain a.com)
@'
companyName,website
Alpha Co,https://a.com
'@ | Out-File -FilePath $master -Encoding utf8

# new batch: a.com duplicate + b.com new
@'
companyName,website
Alpha Limited,http://www.a.com/contact
Beta Co,https://b.com
'@ | Out-File -FilePath $new -Encoding utf8

& (Join-Path $here 'merge-to-master.ps1') -NewCsv $new -Master $master
$rows = Import-Csv $master
if ($rows.Count -ne 2) { throw "FAIL: expected 2 rows, got $($rows.Count)" }
if (-not ($rows.website -match 'b.com')) { throw "FAIL: new b.com not added" }
Write-Host "PASS: dedupe-merge correct (2 rows, includes b.com)"
Remove-Item -Recurse -Force $tmp
