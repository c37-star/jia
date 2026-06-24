# feishu-write.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Write a leads CSV into a Feishu Bitable table via OpenAPI.
# Chinese field display names live in an external UTF-8 JSON (FieldMap) so this source stays ASCII.
param(
  [string]$LeadsCsv   = "",
  [string]$FieldMap   = "",
  [string]$SecretFrom = "",
  [string]$AppId      = "cli_aab22ba31178dbd5",
  [string]$AppToken   = "IRuJbK8NeaWNo0soKQucMFjhnXc",
  [string]$TableId    = "tblQNuRPnT3Ed59E",
  [int]$Limit         = 0,
  [switch]$Wipe
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = "https://open.feishu.cn/open-apis"

function Read-Err($e){ try { $r=$e.Exception.Response; if($r){ $sr=New-Object IO.StreamReader($r.GetResponseStream()); return $sr.ReadToEnd() } } catch {} ; return $e.Exception.Message }

# Send JSON with explicit UTF-8 bytes so Chinese is encoded correctly.
function FS-Call($method,$uri,$obj,$headers){
  $json = $obj | ConvertTo-Json -Depth 10 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  return Invoke-RestMethod -Method $method -Uri $uri -Headers $headers -ContentType "application/json; charset=utf-8" -Body $bytes
}

# --- secret ---
$m = Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret = $m.Matches[0].Groups[1].Value
if (-not $AppSecret) { throw "cannot read app_secret from $SecretFrom" }

# --- token ---
$tok = FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{ app_id=$AppId; app_secret=$AppSecret } @{}
if ($tok.code -ne 0) { throw "token error: $($tok.code) $($tok.msg)" }
$hdr = @{ Authorization = "Bearer $($tok.tenant_access_token)" }
Write-Host "token ok (expire $($tok.expire)s)"

# --- optional wipe: list and delete all existing records (needs read scope) ---
if ($Wipe) {
  $ids = @()
  $pageToken = ""
  do {
    $u = "$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500"
    if ($pageToken) { $u += "&page_token=$pageToken" }
    $lr = Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
    if ($lr.code -ne 0) { throw "list records error: $($lr.code) $($lr.msg)" }
    foreach ($it in $lr.data.items) { $ids += $it.record_id }
    $pageToken = $lr.data.page_token
    $hasMore = $lr.data.has_more
  } while ($hasMore)
  for ($i=0; $i -lt $ids.Count; $i += 500) {
    $end = [Math]::Min($i+499, $ids.Count-1)
    $chunk = @($ids[$i..$end])
    $del = FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_delete" @{ records=$chunk } $hdr
    if ($del.code -ne 0) { throw "batch_delete error: $($del.code) $($del.msg)" }
  }
  Write-Host "wiped $($ids.Count) existing records"
}

# --- field map config (UTF-8) ---
$cfg  = Get-Content -Path $FieldMap -Raw -Encoding UTF8 | ConvertFrom-Json
$want = $cfg.fields

# --- existing fields ---
$ff = Invoke-RestMethod -Method Get -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields?page_size=200" -Headers $hdr
if ($ff.code -ne 0) { throw "list fields error: $($ff.code) $($ff.msg)" }
$existing = @{}
foreach($it in $ff.data.items){ $existing[$it.field_name] = $it.field_id }
$primaryName = $ff.data.items[0].field_name
$primaryId   = $ff.data.items[0].field_id
Write-Host "existing fields: $($ff.data.items.Count) ; primary: $primaryName"

# --- ensure primary renamed to first wanted field ---
$firstCn = $want[0].cn
if (-not $existing.ContainsKey($firstCn)) {
  try {
    $rn = FS-Call 'Put' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields/$primaryId" @{ field_name=$firstCn; type=1 } $hdr
    if ($rn.code -ne 0) { throw "code $($rn.code) $($rn.msg)" }
    $existing.Remove($primaryName) | Out-Null
    $existing[$firstCn] = $primaryId
    Write-Host "renamed primary -> $firstCn"
  } catch {
    Write-Host "rename failed ($($_.Exception.Message)); will create as new field instead"
  }
}

# --- create missing fields ---
foreach($w in $want){
  if ($existing.ContainsKey($w.cn)) { continue }
  $cr = FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields" @{ field_name=$w.cn; type=1 } $hdr
  if ($cr.code -ne 0) { throw "create field error ['$($w.cn)']: $($cr.code) $($cr.msg)" }
  $existing[$w.cn] = $cr.data.field.field_id
  Write-Host "created field: $($w.cn)"
}

# --- read leads ---
$rows = @(Import-Csv -Path $LeadsCsv -Encoding UTF8)
if ($Limit -gt 0 -and $rows.Count -gt $Limit) { $rows = @($rows[0..($Limit-1)]) }
Write-Host "leads to write: $($rows.Count)"

# --- get field types for proper formatting ---
$ffields = Invoke-RestMethod -Method Get -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields?page_size=200" -Headers $hdr
$F = @{}
foreach($it in $ffields.data.items){
  $F[$it.field_name] = $it
}

# --- build records (only non-empty values) ---
$records = @()
foreach($row in $rows){
  $fields = @{}
  foreach($w in $want){
    $v = "$($row.($w.key))"
    if ($v -ne "") {
      $t = 0
      if($F[$w.cn]){ $t = [int]$F[$w.cn].type }
      # type 2=number, 5=date, else text
      if($t -eq 2){
        if($v -match '^\d+$'){ $fields[$w.cn] = [int]$v }
      }
      elseif($t -eq 5){
        if($v -match '^\d{8}$'){
          $y = [int]$v.Substring(0,4)
          $mo = [int]$v.Substring(4,2)
          $d = [int]$v.Substring(6,2)
          $fields[$w.cn] = [DateTimeOffset]::new($y,$mo,$d,0,0,0,[TimeSpan]::Zero).ToUnixTimeMilliseconds()
        }
      }
      else{
        $fields[$w.cn] = $v
      }
    }
  }
  $records += @{ fields = $fields }
}
if ($records.Count -gt 0) { Write-Host ("sample record field count: " + $records[0].fields.Count) }

# --- batch create (max 1000 per call) ---
$total = 0
for ($i=0; $i -lt $records.Count; $i += 500) {
  $end = [Math]::Min($i+499, $records.Count-1)
  $chunk = @($records[$i..$end])
  $bc = FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_create" @{ records=$chunk } $hdr
  if ($bc.code -ne 0) { throw "batch_create error: $($bc.code) $($bc.msg)" }
  $total += $bc.data.records.Count
}
Write-Host "DONE: wrote $total records into Feishu table"
