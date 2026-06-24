# feishu-beautify.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Convert plain-text fields into colored single-select / number / date types for nicer visuals.
# Chinese field names & option labels come from an external UTF-8 config (keeps this source ASCII).
param(
  [Parameter(Mandatory=$true)][string]$Config,
  [Parameter(Mandatory=$true)][string]$SecretFrom,
  [string]$AppId    = "cli_aab22ba31178dbd5",
  [string]$AppToken = "IRuJbK8NeaWNo0soKQucMFjhnXc",
  [string]$TableId  = "tblQNuRPnT3Ed59E"
)
$ErrorActionPreference='Stop'
[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12
$base="https://open.feishu.cn/open-apis"

function FS-Call($method,$uri,$obj,$headers){
  $json=$obj|ConvertTo-Json -Depth 12 -Compress
  $bytes=[Text.Encoding]::UTF8.GetBytes($json)
  return Invoke-RestMethod -Method $method -Uri $uri -Headers $headers -ContentType "application/json; charset=utf-8" -Body $bytes
}

$m=Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret=$m.Matches[0].Groups[1].Value
$tok=FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if($tok.code -ne 0){throw "token error $($tok.code) $($tok.msg)"}
$hdr=@{Authorization="Bearer $($tok.tenant_access_token)"}

$cfg=Get-Content $Config -Raw -Encoding UTF8|ConvertFrom-Json

# read all records (capture record_id + values BEFORE any type change)
$records=@(); $pt=""
do{
  $u="$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500";if($pt){$u+="&page_token=$pt"}
  $lr=Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
  if($lr.code -ne 0){throw "list error $($lr.code) $($lr.msg)"}
  $records+=$lr.data.items; $pt=$lr.data.page_token;$hm=$lr.data.has_more
}while($hm)

# field name -> id
$ff=Invoke-RestMethod -Method Get -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields?page_size=200" -Headers $hdr
$fid=@{}; foreach($it in $ff.data.items){ $fid[$it.field_name]=$it.field_id }

function Put-Field($cn,$body){
  $id=$fid[$cn]; if(-not $id){ Write-Host "  (skip, no field: $cn)"; return }
  $r=FS-Call 'Put' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields/$id" $body $hdr
  if($r.code -ne 0){throw "put field [$cn] error $($r.code) $($r.msg)"}
}

# 1) single-select with colors
foreach($s in $cfg.singleSelect){
  $cn=$s.cn
  if($s.options){ $vals=@($s.options) }
  else{ $set=[ordered]@{}; foreach($rec in $records){ $v="$($rec.fields.$cn)"; if($v){$set[$v]=$true} }; $vals=@($set.Keys) }
  $opts=@(); for($i=0;$i -lt $vals.Count;$i++){ $opts+=@{ name=$vals[$i]; color=($i % 7) } }
  Put-Field $cn @{ field_name=$cn; type=3; property=@{ options=$opts } }
  Write-Host "single-select: $cn ($($vals.Count) options)"
}

# 2) number
foreach($cn in $cfg.number){ Put-Field $cn @{ field_name=$cn; type=2; property=@{ formatter="0" } }; Write-Host "number: $cn" }

# 3) date
foreach($cn in $cfg.date){ Put-Field $cn @{ field_name=$cn; type=5; property=@{ date_formatter="yyyy/MM/dd"; auto_fill=$false } }; Write-Host "date: $cn" }

# 4) re-set numeric/date values (type change may blank them)
$numFields=@($cfg.number); $dateFields=@($cfg.date)
$updates=@()
foreach($rec in $records){
  $f=@{}
  foreach($cn in $numFields){ $t="$($rec.fields.$cn)"; if($t -match '^\d+$'){ $f[$cn]=[int]$t } else { $f[$cn]=0 } }
  foreach($cn in $dateFields){ $t="$($rec.fields.$cn)"; if($t -match '^\d{8}$'){ $y=[int]$t.Substring(0,4);$mo=[int]$t.Substring(4,2);$d=[int]$t.Substring(6,2); $f[$cn]=[DateTimeOffset]::new($y,$mo,$d,0,0,0,[TimeSpan]::Zero).ToUnixTimeMilliseconds() } }
  if($f.Count){ $updates+=@{ record_id=$rec.record_id; fields=$f } }
}
for($i=0;$i -lt $updates.Count;$i+=500){
  $e=[Math]::Min($i+499,$updates.Count-1)
  $bu=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_update" @{records=@($updates[$i..$e])} $hdr
  if($bu.code -ne 0){throw "batch_update error $($bu.code) $($bu.msg)"}
}
Write-Host "DONE: beautified fields; re-set $($updates.Count) records' number/date values"
