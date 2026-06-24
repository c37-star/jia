param(
  [Parameter(Mandatory=$true)][string]$TargetsJson,
  [Parameter(Mandatory=$true)][string]$OutputJson,
  [int]$TimeoutMs = 10000
)
$ErrorActionPreference = 'Continue'

function Get-NameParts($fullName) {
  $lp = [char]0xFF08; $rp = [char]0xFF09
  $cleaned = $fullName -replace "[$lp(][^$rp)]+[$rp)]", '' -replace '\s+', ' '
  $parts = $cleaned.Trim().Split(' ', [System.StringSplitOptions]::RemoveEmptyEntries)
  if ($parts.Count -lt 2) { return $null }
  $first = ($parts[0].ToLower() -replace '[^a-z]', '')
  $last  = ($parts[-1].ToLower() -replace '[^a-z]', '')
  if ($first.Length -lt 2 -or $last.Length -lt 2) { return $null }
  return @{ first = $first; last = $last; fi = $first[0].ToString() }
}

function Get-EmailPermutations($name, $domain) {
  $np = Get-NameParts $name
  if (-not $np) { return @() }
  $f = $np.first; $l = $np.last; $fi = $np.fi
  return @("$f.$l@$domain","$fi.$l@$domain","$f@$domain","$f$l@$domain","$l.$f@$domain","$fi$l@$domain","$l@$domain") | Select-Object -Unique
}

function Get-MXHost($domain) {
  try {
    return Resolve-DnsName -Name $domain -Type MX -ErrorAction Stop |
           Where-Object { $_.Type -eq 'MX' } | Sort-Object Preference |
           Select-Object -First 1 -ExpandProperty NameExchange
  } catch { return $null }
}

function New-SMTPSession($mxHost, $timeoutMs) {
  # 建立 TCP 连接并处理 STARTTLS
  $tcp = New-Object System.Net.Sockets.TcpClient
  $conn = $tcp.BeginConnect($mxHost, 25, $null, $null)
  if (-not $conn.AsyncWaitHandle.WaitOne($timeoutMs)) { $tcp.Close(); return $null }
  $tcp.EndConnect($conn)
  $stream = $tcp.GetStream()
  $stream.ReadTimeout  = $timeoutMs
  $stream.WriteTimeout = $timeoutMs

  $reader = New-Object System.IO.StreamReader($stream)
  $writer = New-Object System.IO.StreamWriter($stream)
  $writer.AutoFlush = $true; $writer.NewLine = "`r`n"

  # 读取横幅（可能为空或延迟）
  $banner = ""
  try { $banner = $reader.ReadLine() } catch {}

  # 若横幅空（可能需要等待）则再试一次
  if (-not $banner) {
    Start-Sleep -Milliseconds 1000
    try { $banner = $reader.ReadLine() } catch {}
  }

  $hasTLS = $false
  if ($banner -match '^220') {
    $writer.WriteLine("EHLO verify.check")
    Start-Sleep -Milliseconds 400
    $caps = ""
    try {
      do { $line = $reader.ReadLine(); $caps += $line } while ($line -match '^\d{3}-')
    } catch {}
    $hasTLS = $caps -match 'STARTTLS'

    if ($hasTLS) {
      $writer.WriteLine("STARTTLS")
      Start-Sleep -Milliseconds 400
      try { $null = $reader.ReadLine() } catch {}
      # TLS 握手
      $ssl = New-Object System.Net.Security.SslStream($stream, $false, { $true })
      try {
        $ssl.AuthenticateAsClient($mxHost)
        $reader = New-Object System.IO.StreamReader($ssl)
        $writer = New-Object System.IO.StreamWriter($ssl)
        $writer.AutoFlush = $true; $writer.NewLine = "`r`n"
        # 重新 EHLO
        $writer.WriteLine("EHLO verify.check")
        Start-Sleep -Milliseconds 400
        try { do { $null = $reader.ReadLine() } while ($reader.Peek() -gt -1) } catch {}
      } catch { }
    }
  }

  return @{ tcp=$tcp; reader=$reader; writer=$writer }
}

function Test-SMTPAddress($email, $mxHost, $timeoutMs) {
  $sess = $null
  try {
    $sess = New-SMTPSession $mxHost $timeoutMs
    if (-not $sess) { return 'timeout' }
    $w = $sess.writer; $r = $sess.reader

    $w.WriteLine("MAIL FROM:<v@verify.check>"); Start-Sleep -Milliseconds 400
    try { do { $line = $r.ReadLine() } while ($line -match '^\d{3}-') } catch {}

    $w.WriteLine("RCPT TO:<$email>"); Start-Sleep -Milliseconds 700
    $resp = ""
    try {
      $resp = $r.ReadLine()
      while ($resp -match '^\d{3}-') { $resp = $r.ReadLine() }
    } catch {}

    try { $w.WriteLine("QUIT") } catch {}
    $sess.tcp.Close()

    if ($resp -match '^250') { return 'valid' }
    if ($resp -match '^(55\d|45\d|50\d)') { return 'invalid' }
    return 'unknown'
  } catch {
    try { $sess.tcp.Close() } catch {}
    return 'error'
  }
}

function Test-CatchAll($mxHost, $domain, $timeoutMs) {
  $fake = "zzz-no-user-$(Get-Random -Maximum 99999)@$domain"
  return (Test-SMTPAddress $fake $mxHost $timeoutMs) -eq 'valid'
}

$targets = Get-Content $TargetsJson -Raw -Encoding UTF8 | ConvertFrom-Json
Write-Host "Total: $($targets.Count) companies"
$results = New-Object System.Collections.Generic.List[object]
$found = 0; $i = 0

foreach ($t in $targets) {
  $i++
  Write-Host "[$i/$($targets.Count)] $($t.domain)" -NoNewline
  $mxHost = Get-MXHost $t.domain
  if (-not $mxHost) { Write-Host " -> no MX"; continue }
  if (Test-CatchAll $mxHost $t.domain $TimeoutMs) { Write-Host " -> catch-all"; continue }
  $verified = $null
  foreach ($name in $t.names) {
    foreach ($email in (Get-EmailPermutations $name $t.domain)) {
      if ((Test-SMTPAddress $email $mxHost $TimeoutMs) -eq 'valid') {
        $verified = @{ name=$name; email=$email }; break
      }
    }
    if ($verified) { break }
  }
  if ($verified) {
    $found++; Write-Host " -> FOUND: $($verified.email)"
    $results.Add([PSCustomObject]@{
      recordId=$t.recordId; verifiedEmail=$verified.email; verifiedName=$verified.name; domain=$t.domain
    }) | Out-Null
  } else { Write-Host " -> not found" }
}

Write-Host "Done: $found / $i verified"
$results | ConvertTo-Json -Depth 5 | Set-Content $OutputJson -Encoding UTF8
Write-Host "Saved to $OutputJson"