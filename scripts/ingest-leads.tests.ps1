# ingest-leads.tests.ps1  (ASCII-only source for PowerShell 5.1 safety)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$tmp  = Join-Path $env:TEMP ("ingest-test-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$json   = Join-Path $tmp 'leads.json'
$master = Join-Path $tmp 'master.csv'

# notes contains a comma -> tests CSV escaping; two leads, distinct domains
$payload = @'
{"leads":[
 {"companyName":"Beta Trade","customerType":"Distributor","country":"Nigeria","website":"https://beta.ng","email":"info@beta.ng","matchScore":"B","matchReason":"importer","notes":"has email, whatsapp and phone"},
 {"companyName":"Gamma EPC","customerType":"EPC","country":"South Africa","website":"https://gamma.co.za","matchScore":"A","matchReason":"buyer","notes":"good"}
]}
'@
$payload | Out-File -FilePath $json -Encoding utf8

& (Join-Path $here 'ingest-leads.ps1') -LeadsJson $json -OutDir $tmp -Master $master -DateStr '20260622'

$rows = @(Import-Csv -Path $master -Encoding UTF8)
if ($rows.Count -ne 2) { throw "FAIL: expected 2 rows, got $($rows.Count)" }
$beta = $rows | Where-Object { $_.website -match 'beta.ng' }
if (-not $beta) { throw "FAIL: beta row missing" }
if ($beta.notes -notmatch 'whatsapp') { throw "FAIL: notes with comma not preserved" }
if ($beta.foundDate -ne '20260622') { throw "FAIL: foundDate not set" }
$cols = ($rows[0].psobject.Properties.Name)
if ($cols[0] -ne 'companyName') { throw "FAIL: first column should be companyName, got $($cols[0])" }
Write-Host "PASS: ingest correct (2 rows, comma-notes escaped, foundDate, column order)"
Remove-Item -Recurse -Force $tmp
