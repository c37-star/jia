# ============================================================
# 持续滚动发现 - 全球客户自动采集循环
# 每批完成后自动：合并主表 CSV + 推送飞书
# 用法：powershell -ExecutionPolicy Bypass -File lead-finder-loop.ps1
# 停止：Ctrl+C
# ============================================================
param(
    [int]   $BatchSize         = 5,
    [int]   $PerCountryPerType = 4,
    [string]$OutputDir         = "G:\我的云端硬盘\客户库\runs",
    [string]$MasterCsv         = "G:\我的云端硬盘\客户库\overseas-leads-master.csv",
    [string]$WorkflowPath      = "G:\我的云端硬盘\海外客户获取\workflows\lead-finder-v3.workflow.js",
    [string]$SeenDomainsFile   = "G:\我的云端硬盘\客户库\seen-domains.json",
    [string]$LogFile           = "G:\我的云端硬盘\客户库\runs\discovery-loop.log",
    # 下游脚本路径
    [string]$IngestScript      = "G:\我的云端硬盘\海外客户获取\scripts\ingest-leads.ps1",
    [string]$FeishuScript      = "G:\我的云端硬盘\海外客户获取\scripts\feishu-append.ps1",
    [string]$FieldMapFile      = "G:\我的云端硬盘\海外客户获取\scripts\feishu-fieldmap-v3.json",
    [string]$SecretsFile       = "G:\我的云端硬盘\海外客户获取\scripts\secrets.env",
    [string]$EmailVerifyScript = "G:\我的云端硬盘\海外客户获取\scripts\email-verify-direct.ps1"
)

# ── 客户类型 ─────────────────────────────────────────────────────────────────
$CustomerTypes = @("电力EPC", "电气承包商", "光伏新能源项目方", "当地电气设备经销商", "电力公司")

# ── 全球国家池（~190个）──────────────────────────────────────────────────────
$AllCountries = @(
    "美国", "加拿大",
    "日本", "韩国", "台湾", "俄罗斯", "朝鲜",
    "哈萨克斯坦", "乌兹别克斯坦", "土库曼斯坦", "吉尔吉斯斯坦", "塔吉克斯坦",
    "格鲁吉亚", "亚美尼亚", "阿塞拜疆",
    "乌克兰", "白俄罗斯", "摩尔多瓦",
    "波兰", "罗马尼亚", "土耳其", "塞尔维亚", "克罗地亚", "斯洛文尼亚",
    "保加利亚", "北马其顿", "波黑", "阿尔巴尼亚", "科索沃", "黑山",
    "斯洛伐克", "捷克", "匈牙利", "立陶宛", "拉脱维亚", "爱沙尼亚",
    "德国", "法国", "意大利", "西班牙", "葡萄牙",
    "荷兰", "比利时", "瑞士", "奥地利", "希腊",
    "瑞典", "挪威", "丹麦", "芬兰", "英国", "爱尔兰",
    "卢森堡", "马耳他", "塞浦路斯", "冰岛", "列支敦士登", "摩纳哥", "圣马力诺", "安道尔",
    "沙特阿拉伯", "阿联酋", "伊拉克", "卡塔尔", "科威特", "约旦",
    "阿曼", "巴林", "也门", "叙利亚", "黎巴嫩", "以色列", "巴勒斯坦", "伊朗",
    "尼日利亚", "南非", "肯尼亚", "加纳", "坦桑尼亚", "埃塞俄比亚",
    "赞比亚", "津巴布韦", "乌干达", "卢旺达", "马拉维", "纳米比亚",
    "博茨瓦纳", "莱索托", "斯威士兰", "塞拉利昂", "利比里亚", "冈比亚",
    "南苏丹", "索马里", "厄立特里亚", "毛里求斯", "塞舌尔",
    "摩洛哥", "阿尔及利亚", "突尼斯", "利比亚", "埃及", "苏丹",
    "毛里塔尼亚", "吉布提", "科摩罗",
    "科特迪瓦", "塞内加尔", "喀麦隆", "马里", "布基纳法索", "尼日尔",
    "乍得", "几内亚", "多哥", "贝宁", "加蓬", "刚果共和国",
    "刚果民主共和国", "中非共和国", "布隆迪", "马达加斯加", "赤道几内亚",
    "安哥拉", "莫桑比克", "佛得角", "几内亚比绍", "圣多美和普林西比",
    "印度", "孟加拉国", "巴基斯坦", "斯里兰卡", "尼泊尔", "不丹", "马尔代夫", "阿富汗",
    "越南", "印度尼西亚", "泰国", "马来西亚", "菲律宾", "缅甸",
    "柬埔寨", "老挝", "文莱", "东帝汶", "新加坡", "蒙古",
    "巴布亚新几内亚", "澳大利亚", "新西兰", "斐济",
    "所罗门群岛", "瓦努阿图", "萨摩亚", "汤加",
    "密克罗尼西亚", "马绍尔群岛", "帕劳", "基里巴斯", "图瓦卢", "瑙鲁",
    "墨西哥", "哥伦比亚", "智利", "秘鲁", "阿根廷", "厄瓜多尔",
    "玻利维亚", "巴拿马", "委内瑞拉", "巴拉圭", "乌拉圭",
    "危地马拉", "洪都拉斯", "萨尔瓦多", "尼加拉瓜", "哥斯达黎加",
    "古巴", "多米尼加", "巴西",
    "牙买加", "特立尼达和多巴哥", "圭亚那", "苏里南", "海地", "巴巴多斯",
    "伯利兹", "巴哈马", "格林纳达", "圣卢西亚", "安提瓜和巴布达",
    "圣文森特和格林纳丁斯", "圣基茨和尼维斯", "多米尼克"
)

# ═══════════════════════════════════════════════════════════════
# 工具函数
# ═══════════════════════════════════════════════════════════════

function Write-Log {
    param([string]$Msg, [string]$Color = "White")
    $Line = "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] $Msg"
    Write-Host $Line -ForegroundColor $Color
    Add-Content -Path $LogFile -Value $Line -Encoding UTF8
}

function Format-Duration([double]$Minutes) {
    if ($Minutes -lt 60) { return "$([math]::Round($Minutes,1)) 分钟" }
    return "$([math]::Round($Minutes/60,1)) 小时"
}

function Get-Domain([string]$Input) {
    if ([string]::IsNullOrWhiteSpace($Input)) { return "" }
    if ($Input -match '^(?:https?://)?(?:www\.)?([^/\s?#]+)') { return $matches[1].ToLower() }
    if ($Input -match '@([^@\s]+)$') { return $matches[1].ToLower() }
    return ""
}

function Load-SeenDomains {
    if (-not (Test-Path $SeenDomainsFile)) { return @() }
    try {
        $parsed = Get-Content $SeenDomainsFile -Raw -Encoding UTF8 | ConvertFrom-Json
        return @($parsed)
    } catch { Write-Log "域名库读取失败：$_" "DarkYellow"; return @() }
}

function Save-SeenDomains([string[]]$Domains) {
    try { $Domains | ConvertTo-Json -Depth 1 | Set-Content $SeenDomainsFile -Encoding UTF8 }
    catch { Write-Log "域名库保存失败：$_" "Red" }
}

function Extract-Domains($Leads) {
    if (-not $Leads) { return @() }
    $domains = foreach ($l in $Leads) {
        $d = Get-Domain $l.website
        if (-not $d) { $d = Get-Domain $l.email }
        if (-not $d) { $d = Get-Domain $l.sourceUrl }
        # 过滤掉 B2B 平台和社交媒体的域名，它们不代表公司本身
        if ($d -and $d -notmatch '\.(linkedin|kompass|europages|dnb|alibaba|facebook|twitter)\.') { $d }
    }
    return @($domains | Where-Object { $_ } | Select-Object -Unique)
}

# 把 V3 schema 输出转换成下游脚本（ingest-leads / feishu-append）期望的字段格式
function Convert-LeadsToImportFormat($Leads) {
    $result = foreach ($l in $Leads) {

        # 从 contactsCard 第一条非通用联系人中提取姓名和职务
        $contactName = ""; $contactTitle = ""
        if ($l.contactsCard) {
            foreach ($line in ($l.contactsCard -split '\n')) {
                $parts = @($line -split '\|' | ForEach-Object { $_.Trim() })
                $name = if ($parts.Count -ge 1) { $parts[0] } else { "" }
                if ($name -and $name -ne "通用" -and $name -ne "-" -and $name -ne "") {
                    $contactName  = $name
                    $contactTitle = if ($parts.Count -ge 2 -and $parts[1] -ne "-") { $parts[1] } else { "" }
                    break
                }
            }
        }

        # 判断邮箱类型
        $emailType = ""
        if ($l.email) {
            $genericPrefixes = '^(info|contact|sales|admin|support|hello|office|enquiry|enquiries|general|service|mail)@'
            $emailType = if ($l.email -match $genericPrefixes) { "通用" } else { "个人" }
        }

        # 电压等级：equipmentLabel 有具体数值时使用，否则留空
        $voltageLevel = ""
        if ($l.equipmentLabel -and $l.equipmentLabel -notin @("其他", "竞品-不适用")) {
            $voltageLevel = $l.equipmentLabel
        }

        [pscustomobject]@{
            customerType         = "$($l.customerType)"
            companyName          = "$($l.companyName)"
            country              = "$($l.country)"
            city                 = "$($l.city)"
            website              = "$($l.website)"
            email                = "$($l.email)"
            emailType            = $emailType
            whatsapp             = "$($l.whatsapp)"
            contactName          = $contactName
            contactTitle         = $contactTitle
            contactsCard         = "$($l.contactsCard)"
            mainProducts         = "$($l.mainProducts)"
            equipmentVoltageLevel = $voltageLevel
            equipmentLabel       = "$($l.equipmentLabel)"
            companySize          = "$($l.companySize)"
            marketCoverage       = "$($l.marketCoverage)"
            industryStanding     = "$($l.industryStanding)"
            matchScore           = "$($l.matchScore)"
            matchReason          = "$($l.matchReason)"
            followUpStatus       = "$($l.followUpStatus)"
            followUpCount        = "$($l.followUpCount)"
            sourceUrl            = "$($l.sourceUrl)"
            notes                = "$($l.notes)"
        }
    }
    return @($result)
}

# ═══════════════════════════════════════════════════════════════
# 初始化
# ═══════════════════════════════════════════════════════════════
if (-not (Test-Path $OutputDir)) { New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null }

Write-Log "======================================================" "Cyan"
Write-Log "  持续滚动发现 启动" "Cyan"
Write-Log "  国家池：$($AllCountries.Count) 个  |  每批：$BatchSize 国" "Cyan"
Write-Log "  客户类型：$($CustomerTypes -join ' / ')" "Cyan"
Write-Log "  主表：$MasterCsv" "Cyan"
Write-Log "  按 Ctrl+C 停止" "Cyan"
Write-Log "======================================================" "Cyan"

$SessionStart = Get-Date
$RunCount = 0; $TotalFound = 0; $TotalA = 0; $TotalB = 0

# ═══════════════════════════════════════════════════════════════
# 主循环
# ═══════════════════════════════════════════════════════════════
while ($true) {
    $RunCount++
    $Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $DateStr   = Get-Date -Format "yyyyMMdd"
    $RunFile   = "$OutputDir\lead-finder-$Timestamp.json"
    $ImportFile = "$OutputDir\import-$Timestamp.json"

    # ── 1. 加载域名库 ────────────────────────────────────────────
    $SeenDomains = @(Load-SeenDomains)
    Write-Log "" "Gray"
    Write-Log "─── 第 $RunCount 批 ───────────────────────────────────────" "Yellow"
    Write-Log "域名库：$($SeenDomains.Count) 个已入库域名（本批跳过）" "Gray"

    # ── 2. 随机抽取国家 ──────────────────────────────────────────
    $Selected = $AllCountries | Get-Random -Count ([Math]::Min($BatchSize, $AllCountries.Count))
    Write-Log "国家：$($Selected -join '、')" "Yellow"

    # ── 3. 构建 args 并调用工作流 ────────────────────────────────
    $ArgsObj = [ordered]@{
        countries         = @($Selected)
        customerTypes     = @($CustomerTypes)
        perCountryPerType = $PerCountryPerType
        dateStr           = $DateStr
        excludeDomains    = @($SeenDomains)
    }
    $ArgsJson = $ArgsObj | ConvertTo-Json -Compress -Depth 4

    $Prompt = @"
请立即用 Workflow 工具执行工作流，不要解释，直接执行：
- scriptPath: "$WorkflowPath"
- args: $ArgsJson

工作流执行完成后，用 Write 工具把返回的完整 JSON 结果写入：
$RunFile
（UTF-8 编码，直接写 JSON，不要加任何包装）
"@

    Write-Log "启动工作流..." "Gray"
    $RunStart = Get-Date
    try {
        claude -p $Prompt --dangerously-skip-permissions 2>&1 | Out-Null
        $ExitCode = $LASTEXITCODE
    } catch {
        Write-Log "claude 命令异常：$_" "Red"; $ExitCode = 1
    }
    $Duration = ((Get-Date) - $RunStart).TotalMinutes

    # ── 4. 解析结果 ──────────────────────────────────────────────
    if (-not (Test-Path $RunFile)) {
        Write-Log "警告：结果文件未生成（$(Format-Duration $Duration)），跳过本批" "Red"
        continue
    }

    $Data = $null
    try { $Data = Get-Content $RunFile -Raw -Encoding UTF8 | ConvertFrom-Json } catch {
        Write-Log "结果解析失败：$_" "Red"; continue
    }

    if ($Data -and $Data.stats) {
        $s = $Data.stats
        $TotalFound += $s.found; $TotalA += $s.A; $TotalB += $s.B
        Write-Log ("完成（{0}）| 本批 {1} 家（A={2} B={3} C={4} 跳过已入库={5} 初筛淘汰={6}）" -f `
            (Format-Duration $Duration), $s.found, $s.A, $s.B, $s.C,
            $s.skippedExcluded, $s.screenRejected) "Green"
    } else {
        Write-Log "完成（$(Format-Duration $Duration)），结果格式异常" "DarkYellow"
    }

    # ── 5. 更新域名库 ────────────────────────────────────────────
    if ($Data -and $Data.leads) {
        $NewDomains = @(Extract-Domains $Data.leads)
        $AllDomains = @(@($SeenDomains) + @($NewDomains) | Select-Object -Unique | Sort-Object)
        Save-SeenDomains $AllDomains
        Write-Log "域名库：新增 $($NewDomains.Count) 个 → 共 $($AllDomains.Count) 个" "Gray"
    }

    # ── 6. 转换字段格式 → 生成 import 文件 ──────────────────────
    if (-not ($Data -and $Data.leads -and $Data.leads.Count -gt 0)) {
        Write-Log "无有效 leads，跳过入库步骤" "Gray"
        continue
    }

    try {
        $converted = Convert-LeadsToImportFormat $Data.leads
        Write-Log "转换完成：$($converted.Count) 条记录" "Gray"
    } catch {
        Write-Log "字段转换失败：$_" "Red"; continue
    }

    # ── 6b. 邮箱 SMTP 验证（仅 A/B 级有邮箱的记录）────────────────
    $toVerify = @($converted | Where-Object { $_.matchScore -in @('A','B') -and $_.email })
    if ($toVerify.Count -gt 0) {
        Write-Log "SMTP 验证：$($toVerify.Count) 个邮箱..." "Gray"
        $VerifyInputFile  = "$OutputDir\verify-input-$Timestamp.json"
        $VerifyOutputFile = "$OutputDir\verify-output-$Timestamp.json"
        try {
            # 构建验证输入（id 用公司名，email 用已找到的邮箱）
            ($toVerify | ForEach-Object { [pscustomobject]@{ id = $_.companyName; email = $_.email } }) |
                ConvertTo-Json | Set-Content $VerifyInputFile -Encoding UTF8

            & $EmailVerifyScript -EmailsJson $VerifyInputFile -ResultJson $VerifyOutputFile

            # 把验证结果写回 $converted（PSCustomObject 是引用类型，直接修改生效）
            $verifyMap = @{}
            foreach ($vr in (Get-Content $VerifyOutputFile -Raw -Encoding UTF8 | ConvertFrom-Json)) {
                $verifyMap[$vr.id] = $vr.status
            }
            $vValid = 0; $vInvalid = 0; $vCatchAll = 0
            foreach ($lead in $converted) {
                $status = $verifyMap[$lead.companyName]
                if (-not $status) { continue }
                switch ($status) {
                    'valid'     { $vValid++;    $lead.notes = ($lead.notes, "✓ SMTP验证通过" -join "`n").Trim() }
                    'invalid'   { $vInvalid++;  $lead.email = ''; $lead.emailType = '';
                                  $lead.notes = ($lead.notes, "✗ SMTP验证无效，邮箱已清除" -join "`n").Trim() }
                    'catch-all' { $vCatchAll++; $lead.notes = ($lead.notes, "⚠ catch-all域名，邮箱存在性无法确认" -join "`n").Trim() }
                }
            }
            Write-Log "SMTP验证：有效=$vValid  无效(清除)=$vInvalid  catch-all=$vCatchAll  未知=$(($toVerify.Count - $vValid - $vInvalid - $vCatchAll))" "Gray"
        } catch {
            Write-Log "SMTP验证失败（不影响入库）：$_" "DarkYellow"
        }
    }

    # 保存 import 文件（含验证结果）
    @{ leads = $converted } | ConvertTo-Json -Depth 5 | Set-Content $ImportFile -Encoding UTF8

    # ── 7. 合并主表 CSV（全量，包含竞品/无关公司，留档备查）────────
    Write-Log "合并主表 CSV..." "Gray"
    try {
        & $IngestScript -LeadsJson $ImportFile -OutDir $OutputDir -Master $MasterCsv -DateStr $DateStr
        Write-Log "主表 CSV 合并完成" "Green"
    } catch {
        Write-Log "主表合并失败：$_" "Red"
    }

    # ── 8. 推送飞书（仅有效潜在客户，过滤竞品和无关公司）──────────
    # followUpStatus = '不跟进' 的是初筛确认的竞品或无关公司，不推飞书
    $feishuLeads = @($converted | Where-Object { $_.followUpStatus -ne '不跟进' })
    $filteredCount = $converted.Count - $feishuLeads.Count
    if ($filteredCount -gt 0) {
        Write-Log "飞书过滤：排除 $filteredCount 家竞品/无关公司，推送 $($feishuLeads.Count) 家" "Gray"
    }

    if ($feishuLeads.Count -eq 0) {
        Write-Log "无有效潜在客户，跳过飞书推送" "Gray"
    } else {
        $FeishuFile = "$OutputDir\feishu-$Timestamp.json"
        @{ leads = $feishuLeads } | ConvertTo-Json -Depth 5 | Set-Content $FeishuFile -Encoding UTF8
        Write-Log "推送飞书..." "Gray"
        try {
            & $FeishuScript -LeadsJson $FeishuFile -FieldMap $FieldMapFile -SecretFrom $SecretsFile -DateStr $DateStr
            Write-Log "飞书推送完成（$($feishuLeads.Count) 家）" "Green"
        } catch {
            Write-Log "飞书推送失败：$_" "Red"
        }
    }

    # ── 9. 累计统计 ──────────────────────────────────────────────
    $SessionMin = ((Get-Date) - $SessionStart).TotalMinutes
    Write-Log ("累计：$RunCount 批 | 共 $TotalFound 家（A=$TotalA B=$TotalB）| 运行 $(Format-Duration $SessionMin)") "Cyan"
}
