# feishu-rebuild.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Rebuild the Feishu Bitable table to an EXACT ordered field set, then load records from a JSON file.
# Steps: wipe records -> delete all non-primary fields -> rename primary -> create fields in order -> write records.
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
if(-not $AppSecret){throw "cannot read app_secret"}

$tok=FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if($tok.code -ne 0){throw "token error $($tok.code) $($tok.msg)"}
$hdr=@{Authorization="Bearer $($tok.tenant_access_token)"}
Write-Host "token ok"

$cfg=Get-Content $FieldMap -Raw -Encoding UTF8|ConvertFrom-Json
$want=$cfg.fields

# 1) wipe records
$ids=@();$pt=""
do{
  $u="$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500";if($pt){$u+="&page_token=$pt"}
  $lr=Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
  if($lr.code -ne 0){throw "list rec error $($lr.code) $($lr.msg)"}
  foreach($it in $lr.data.items){$ids+=$it.record_id}
  $pt=$lr.data.page_token;$hm=$lr.data.has_more
}while($hm)
for($i=0;$i -lt $ids.Count;$i+=500){$e=[Math]::Min($i+499,$ids.Count-1);$null=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_delete" @{records=@($ids[$i..$e])} $hdr}
Write-Host "wiped $($ids.Count) records"

# 2) delete all non-primary fields
$ff=Invoke-RestMethod -Method Get -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields?page_size=200" -Headers $hdr
$primary=$ff.data.items[0]
$delcount=0
foreach($it in $ff.data.items){
  if($it.field_id -eq $primary.field_id){continue}
  $d=Invoke-RestMethod -Method Delete -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields/$($it.field_id)" -Headers $hdr
  if($d.code -ne 0){throw "delete field error $($d.code) $($d.msg)"}
  $delcount++
}
Write-Host "deleted $delcount non-primary fields"

# 3) rename primary, then create remaining fields IN ORDER
$rn=FS-Call 'Put' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields/$($primary.field_id)" @{field_name=$want[0].cn;type=1} $hdr
if($rn.code -ne 0){throw "rename error $($rn.code) $($rn.msg)"}
for($k=1;$k -lt $want.Count;$k++){
  $cr=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields" @{field_name=$want[$k].cn;type=1} $hdr
  if($cr.code -ne 0){throw "create field error [$($want[$k].cn)] $($cr.code) $($cr.msg)"}
}
Write-Host "fields rebuilt in order: $($want.Count) total"

# 4) write records from JSON
$data=Get-Content $LeadsJson -Raw -Encoding UTF8|ConvertFrom-Json
$rows=@($data.leads)
$records=@()
foreach($row in $rows){
  $fields=@{}
  foreach($w in $want){ $v="$($row.($w.key))"; if($v -ne ""){$fields[$w.cn]=$v} }
  $records+=@{fields=$fields}
}
for($i=0;$i -lt $records.Count;$i+=500){
  $e=[Math]::Min($i+499,$records.Count-1)
  $bc=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_create" @{records=@($records[$i..$e])} $hdr
  if($bc.code -ne 0){throw "batch_create error $($bc.code) $($bc.msg)"}
}
Write-Host "DONE: wrote $($records.Count) records into $($want.Count)-field table"
