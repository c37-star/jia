# feishu-append.ps1  (ASCII-only source for PowerShell 5.1 safety)
# Append NEW leads from a workflow JSON into the Feishu table, de-duplicating by normalized primary name.
# Respects existing field types: single-select (auto-adds missing options), number, date.
param(
  [Parameter(Mandatory=$true)][string]$LeadsJson,
  [Parameter(Mandatory=$true)][string]$FieldMap,
  [Parameter(Mandatory=$true)][string]$SecretFrom,
  [string]$DateStr  = (Get-Date -Format 'yyyyMMdd'),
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
function Norm($s){ return ([string]$s).ToLower() -replace '[^a-z0-9a-яё]','' }

$m=Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret=$m.Matches[0].Groups[1].Value
$tok=FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if($tok.code -ne 0){throw "token error $($tok.code) $($tok.msg)"}
$hdr=@{Authorization="Bearer $($tok.tenant_access_token)"}

$cfg=Get-Content $FieldMap -Raw -Encoding UTF8|ConvertFrom-Json
$want=$cfg.fields
$keyCn=$want[0].cn; $keyKey=$want[0].key

# fields: name -> object (id, type, property.options)
$ff=Invoke-RestMethod -Method Get -Uri "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields?page_size=200" -Headers $hdr
$F=@{}; foreach($it in $ff.data.items){ $F[$it.field_name]=$it }

# existing primary values (normalized) for dedup
$seen=@{}; $pt=""
do{
  $u="$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500";if($pt){$u+="&page_token=$pt"}
  $lr=Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
  if($lr.code -ne 0){throw "list error $($lr.code) $($lr.msg)"}
  foreach($it in $lr.data.items){ $k=Norm($it.fields.$keyCn); if($k){$seen[$k]=$true} }
  $pt=$lr.data.page_token;$hm=$lr.data.has_more
}while($hm)
Write-Host "existing records: $($seen.Count)"

# leads -> filter new (dedup by normalized primary)
$data=Get-Content $LeadsJson -Raw -Encoding UTF8|ConvertFrom-Json
$rows=@($data.leads)
$new=@(); $skip=0
foreach($row in $rows){ $k=Norm($row.$keyKey); if($k -and -not $seen.ContainsKey($k)){ $new+=$row; $seen[$k]=$true } else { $skip++ } }
Write-Host "incoming $($rows.Count): new $($new.Count), duplicates skipped $skip"
if($new.Count -eq 0){ Write-Host "nothing to append."; return }

# ensure single-select options cover new values
foreach($w in $want){
  $fld=$F[$w.cn]; if(-not $fld){continue}
  if([int]$fld.type -ne 3){continue}
  $opts=@(); $names=@{}
  if($fld.property -and $fld.property.options){ foreach($o in $fld.property.options){ $opts+=@{id=$o.id;name=$o.name;color=$o.color}; $names["$($o.name)"]=$true } }
  $ci=$opts.Count; $added=$false
  foreach($row in $new){ $v="$($row.($w.key))"; if($v -and -not $names.ContainsKey($v)){ $opts+=@{name=$v;color=($ci % 7)}; $names[$v]=$true; $ci++; $added=$true } }
  if($added){ $r=FS-Call 'Put' "$base/bitable/v1/apps/$AppToken/tables/$TableId/fields/$($fld.field_id)" @{field_name=$w.cn;type=3;property=@{options=$opts}} $hdr; if($r.code -ne 0){throw "ensure options [$($w.cn)] $($r.code) $($r.msg)"}; Write-Host "added options to: $($w.cn)" }
}

# build records honoring field types (2=number,5=date,else text)
$records=@()
foreach($row in $new){
  $fields=@{}
  foreach($w in $want){
    if($w.key -eq 'foundDate'){ $raw=$DateStr } else { $raw="$($row.($w.key))" }
    if($raw -eq ""){ continue }
    if(-not $F[$w.cn]){ continue }
    $t=[int]$F[$w.cn].type
    if($t -eq 2){ if($raw -match '^\d+$'){ $fields[$w.cn]=[int]$raw } }
    elseif($t -eq 5){ if($raw -match '^\d{8}$'){ $y=[int]$raw.Substring(0,4);$mo=[int]$raw.Substring(4,2);$d=[int]$raw.Substring(6,2); $fields[$w.cn]=[DateTimeOffset]::new($y,$mo,$d,0,0,0,[TimeSpan]::Zero).ToUnixTimeMilliseconds() } }
    else{ $fields[$w.cn]=$raw }
  }
  $records+=@{fields=$fields}
}

for($i=0;$i -lt $records.Count;$i+=500){
  $e=[Math]::Min($i+499,$records.Count-1)
  $bc=FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_create" @{records=@($records[$i..$e])} $hdr
  if($bc.code -ne 0){throw "batch_create error $($bc.code) $($bc.msg)"}
}
Write-Host "DONE: appended $($records.Count) new leads (skipped $skip duplicates)"
