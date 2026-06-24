# feishu-refresh-update.ps1
# Updates existing Feishu records with refreshed contact info and equipment labels.
# Input: workflow results JSON with [{recordId, contactsCard, email, whatsapp, equipmentLabel, website}]
param(
  [Parameter(Mandatory=$true)][string]$ResultsJson,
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

# Get access token
$m=Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret=$m.Matches[0].Groups[1].Value
$tok=FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if($tok.code -ne 0){throw "token error $($tok.code) $($tok.msg)"}
$hdr=@{Authorization="Bearer $($tok.tenant_access_token)"}

# Parse contactsCard ("姓名 | 职务 | email | whatsapp\n...") into a readable
# display string and extract the best single email address.
function Parse-ContactsCard($card) {
  $result = @{ display = ""; bestEmail = ""; firstName = ""; firstTitle = "" }
  if (-not $card -or $card.Trim() -eq "") { return $result }

  $namedLines    = [System.Collections.Generic.List[string]]::new()
  $genericEmails = [System.Collections.Generic.List[string]]::new()
  $bestEmail     = ""
  $firstName     = ""
  $firstTitle    = ""

  foreach ($line in ($card -split "`n")) {
    $line = $line.Trim()
    if ($line -eq "") { continue }
    $parts = $line -split '\s*\|\s*', 4
    if ($parts.Count -lt 3) { continue }

    $name  = $parts[0].Trim()
    $title = $parts[1].Trim()
    $email = $parts[2].Trim()

    $hasEmail  = $email -and $email -ne "-" -and $email -ne ""
    $isGeneric = $name -match "^通用"

    if ($isGeneric) {
      if ($hasEmail) { $genericEmails.Add($email) | Out-Null }
    } else {
      # 记录第一个具名联系人的姓名和职务
      if (-not $firstName) {
        $firstName  = $name
        $firstTitle = if ($title -and $title -ne "-") { $title } else { "" }
      }
      $entry = $name
      if ($title -and $title -ne "-") { $entry += "（$title）" }
      if ($hasEmail) {
        $entry += " → $email"
        if (-not $bestEmail) { $bestEmail = $email }
      }
      $namedLines.Add($entry) | Out-Null
    }
  }

  $ps = [System.Collections.Generic.List[string]]::new()
  if ($namedLines.Count    -gt 0) { $ps.AddRange($namedLines) }
  if ($genericEmails.Count -gt 0) { $ps.Add("通用: " + ($genericEmails -join ", ")) | Out-Null }

  $result.display    = $ps -join "`n"
  $result.bestEmail  = $bestEmail
  $result.firstName  = $firstName
  $result.firstTitle = $firstTitle
  return $result
}

# Load workflow results
$data = Get-Content $ResultsJson -Raw -Encoding UTF8 | ConvertFrom-Json
$results = @($data.results)

Write-Host "共 $($results.Count) 条结果，准备写入飞书"

# Build update records
$records = @()
$skipped = 0
foreach ($r in $results) {
  if (-not $r.recordId) { $skipped++; continue }

  $parsed = Parse-ContactsCard "$($r.contactsCard)"

  # 邮箱优先取有具名联系人的地址，否则回退到 JSON 自带的 email 字段
  $emailVal = if ($parsed.bestEmail) { $parsed.bestEmail } else { "$($r.email)" }

  $fields = @{}

  if ($parsed.firstName)                            { $fields["联系人"]    = $parsed.firstName }
  if ($parsed.firstTitle)                           { $fields["职务"]      = $parsed.firstTitle }
  if ($emailVal -and $emailVal -ne "-")             { $fields["邮箱"]      = $emailVal }
  if ($parsed.display)                              { $fields["备注"]      = $parsed.display }
  if ("$($r.whatsapp)" -and "$($r.whatsapp)" -ne "-" -and "$($r.whatsapp)" -ne "") {
                                                      $fields["WhatsApp"]  = "$($r.whatsapp)" }
  if ("$($r.equipmentLabel)" -and "$($r.equipmentLabel)" -ne "") {
                                                      $fields["主采设备类型"] = "$($r.equipmentLabel)" }
  if ("$($r.website)" -and "$($r.website)" -ne "")  { $fields["官网"]      = "$($r.website)" }

  if ($fields.Count -gt 0) {
    $records += @{record_id = $r.recordId; fields = $fields}
  } else {
    $skipped++
  }
}

Write-Host "有效更新: $($records.Count) 条，跳过: $skipped 条"
if ($records.Count -eq 0) { Write-Host "无记录需要更新。"; return }

# Batch update (max 500 per call)
$updated = 0
for ($i = 0; $i -lt $records.Count; $i += 500) {
  $e = [Math]::Min($i + 499, $records.Count - 1)
  $batch = @($records[$i..$e])
  Write-Host "批次 $([Math]::Floor($i/500)+1)：更新 $($batch.Count) 条..."
  $res = FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_update" @{records=$batch} $hdr
  if ($res.code -ne 0) { throw "batch_update error $($res.code) $($res.msg)" }
  $updated += $batch.Count
  Write-Host "  已更新: $updated / $($records.Count)"
}

Write-Host "DONE: 共更新 $updated 条飞书记录"
