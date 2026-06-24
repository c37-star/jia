# feishu-update.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Update existing records IN PLACE by matching on the primary (first) field. Does NOT add/delete columns,
# so any field-type customizations you made in Feishu (single-select, number, date) are preserved.
param(
  [Parameter(Mandatory=$true)][string]$LeadsJson,
  [Parameter(Mandatory=$true)][string]$FieldMap,
  [Parameter(Mandatory=$true)][string]$SecretFrom,
  [string]$AppId    = "cli_aab22ba31178dbd5",
  [string]$AppToken = "IRuJbK8NeaWNo0soKQucMFjhnXc",
  [string]$TableId  = "tblQNuRPnT3Ed59E"
)
$ErrorActionPreference='Stop'
[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12
$base="https://open.feishu.cn/open-apis"

function FS-Call($method,$uri,$obj,$headers){
  $json=$obj|ConvertTo-Json -Depth 10 -Compress
  $bytes=[Text.Encoding]::UTF8.GetBytes($json)
  return Invoke-RestMethod -Method $method -Uri $uri -Headers $headers -ContentType "application/json; charset=utf-8" -Body $bytes
}

$m=Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret=$m.Matches[0].Groups[1].Value
$tok=FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if($tok.code -ne 0){throw "token error $($tok.code) $($tok.msg)"}
$hdr=@{Authorization="Bearer $($tok.tenant_access_token)"}

$cfg=Get-Content $FieldMap -Raw -Encoding UTF8|ConvertFrom-Json
$want=$cfg.fields
$keyCn=$want[0].cn      # primary display name (from config, not hardcoded -> keeps source ASCII)
$keyKey=$want[0].key

# read existing records -> map keyfield value -> record_id
$map=@{}; $pt=""
do{
  $u="$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500";if($pt){$u+="&page_token=$pt"}
  $lr=Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
  if($lr.code -ne 0){throw "list error $($lr.code) $($lr.msg)"}
  foreach($it in $lr.data.items){ $k="$($it.fields.$keyCn)"; if($k){$map[$k]=$it.record_id} }
  $pt=$lr.data.page_token;$hm=$lr.data.has_more
}while($hm)
Write-Host "existing records: $($map.Count)"

$data=Get-Content $LeadsJson -Raw -Encoding UTF8|ConvertFrom-Json
$rows=@($data.leads)
$updates=@(); $miss=@()
foreach($row in $rows){
  $key="$($row.$keyKey)"
  if(-not $map.ContainsKey($key)){ $miss+=$key; continue }
  $fields=@{}
  foreach($w in $want){ $v="$($row.($w.key))"; if($v -ne ""){$fields[$w.cn]=$v} }
  $updates+=@{ record_id=$map[$key]; fields=$fields }
}
if($miss.Count){ Write-Host ("UNMATCHED (not updated): " + ($miss -join ', ')) }
for($i=0;$i -lt $updates.Count;$i+=500){
  $e=[Math]::Min($i+499,$updates.Count-1)
  $bu=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_update" @{records=@($updates[$i..$e])} $hdr
  if($bu.code -ne 0){throw "batch_update error $($bu.code) $($bu.msg)"}
}
Write-Host "updated $($updates.Count) records in place"
