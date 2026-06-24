# email-verify-direct.ps1
# 验证已知邮箱地址是否有效（SMTP RCPT TO 探测）
# 输入：JSON 文件，格式 [{ id, email }, ...]
# 输出：JSON 文件，格式 [{ id, email, status }, ...]
#   status: valid | invalid | catch-all | no-mx | timeout | error
param(
    [Parameter(Mandatory=$true)][string]$EmailsJson,
    [Parameter(Mandatory=$true)][string]$ResultJson,
    [int]$TimeoutMs = 8000
)
$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Get-MXHost([string]$Domain) {
    try {
        return Resolve-DnsName -Name $Domain -Type MX -ErrorAction Stop |
               Where-Object { $_.Type -eq 'MX' } | Sort-Object Preference |
               Select-Object -First 1 -ExpandProperty NameExchange
    } catch { return $null }
}

function New-SmtpSession([string]$MxHost, [int]$Timeout) {
    $tcp = New-Object System.Net.Sockets.TcpClient
    $conn = $tcp.BeginConnect($MxHost, 25, $null, $null)
    if (-not $conn.AsyncWaitHandle.WaitOne($Timeout)) { $tcp.Close(); return $null }
    try { $tcp.EndConnect($conn) } catch { $tcp.Close(); return $null }

    $stream = $tcp.GetStream()
    $stream.ReadTimeout  = $Timeout
    $stream.WriteTimeout = $Timeout
    $reader = New-Object System.IO.StreamReader($stream)
    $writer = New-Object System.IO.StreamWriter($stream)
    $writer.AutoFlush = $true; $writer.NewLine = "`r`n"

    # 读取欢迎横幅
    try { $banner = $reader.ReadLine() } catch { $banner = "" }
    if (-not $banner) { Start-Sleep -Milliseconds 800; try { $banner = $reader.ReadLine() } catch {} }

    if ($banner -match '^220') {
        $writer.WriteLine("EHLO verify.local")
        Start-Sleep -Milliseconds 400
        try { do { $line = $reader.ReadLine() } while ($line -match '^\d{3}-') } catch {}
    }
    return @{ tcp = $tcp; reader = $reader; writer = $writer }
}

function Test-Rcpt([hashtable]$Session, [string]$Email) {
    $w = $Session.writer; $r = $Session.reader
    $w.WriteLine("MAIL FROM:<noreply@verify.local>")
    Start-Sleep -Milliseconds 300
    try { do { $line = $r.ReadLine() } while ($line -match '^\d{3}-') } catch {}
    $w.WriteLine("RCPT TO:<$Email>")
    Start-Sleep -Milliseconds 700
    $resp = ""
    try { $resp = $r.ReadLine(); while ($resp -match '^\d{3}-') { $resp = $r.ReadLine() } } catch {}
    # RSET 准备下一次测试
    $w.WriteLine("RSET"); Start-Sleep -Milliseconds 200
    try { $null = $r.ReadLine() } catch {}
    return $resp
}

$items = Get-Content $EmailsJson -Raw -Encoding UTF8 | ConvertFrom-Json
$results = [System.Collections.Generic.List[object]]::new()
$i = 0

foreach ($item in $items) {
    $i++
    $email = "$($item.email)".Trim().ToLower()
    $id    = $item.id
    Write-Host "[$i/$($items.Count)] $email" -NoNewline

    if ($email -notmatch '^[^@]+@(.+)$') {
        Write-Host " -> 格式无效"; $results.Add([pscustomobject]@{ id=$id; email=$email; status='invalid' }); continue
    }
    $domain = $Matches[1]

    $mx = Get-MXHost $domain
    if (-not $mx) {
        Write-Host " -> 无MX记录"; $results.Add([pscustomobject]@{ id=$id; email=$email; status='no-mx' }); continue
    }

    $sess = $null
    try {
        $sess = New-SmtpSession $mx $TimeoutMs
        if (-not $sess) {
            Write-Host " -> 连接超时"; $results.Add([pscustomobject]@{ id=$id; email=$email; status='timeout' }); continue
        }

        # 先测试 catch-all（用明显不存在的地址）
        $fakeEmail = "zz-no-user-776655@$domain"
        $catchResp = Test-Rcpt $sess $fakeEmail
        if ($catchResp -match '^250') {
            Write-Host " -> catch-all（域名接受所有邮件，无法验证）"
            $results.Add([pscustomobject]@{ id=$id; email=$email; status='catch-all' })
        } else {
            # 测试真实邮箱
            $realResp = Test-Rcpt $sess $email
            if ($realResp -match '^250') {
                Write-Host " -> 有效 ✓"
                $results.Add([pscustomobject]@{ id=$id; email=$email; status='valid' })
            } elseif ($realResp -match '^(55\d|45\d)') {
                Write-Host " -> 无效 ✗"
                $results.Add([pscustomobject]@{ id=$id; email=$email; status='invalid' })
            } else {
                Write-Host " -> 未知（$realResp）"
                $results.Add([pscustomobject]@{ id=$id; email=$email; status='unknown' })
            }
        }
    } catch {
        Write-Host " -> 错误：$_"
        $results.Add([pscustomobject]@{ id=$id; email=$email; status='error' })
    } finally {
        try { $sess.writer.WriteLine("QUIT") } catch {}
        try { $sess.tcp.Close() } catch {}
    }
}

$results | ConvertTo-Json -Depth 3 | Set-Content $ResultJson -Encoding UTF8
$valid   = ($results | Where-Object { $_.status -eq 'valid' }).Count
$invalid = ($results | Where-Object { $_.status -eq 'invalid' }).Count
$catchAll = ($results | Where-Object { $_.status -eq 'catch-all' }).Count
Write-Host "完成：有效=$valid  无效=$invalid  catch-all=$catchAll  其他=$(($results.Count - $valid - $invalid - $catchAll))"
