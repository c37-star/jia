# 全流程自动化开发信系统 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 抓取 A/B 级客户后自动生成定制开发信、落盘为 .md 文件、飞书表格标记"已起草"+写入查看链接，并提供本地 Web 服务让用户点链接即可在浏览器阅读邮件。

**Architecture:** 三个 PowerShell 脚本处理 CSV 过滤、文件落盘、飞书更新；一个 Python Flask 服务器渲染草稿 .md 文件为 HTML；一个主工作流将 lead-finder 与 outreach-email 串联并驱动上述脚本。飞书 URL 字段存储 `http://localhost:7788/draft/<公司名>`，点击即在浏览器打开已渲染的邮件。

**Tech Stack:** PowerShell 5.1、Python 3 + Flask + markdown2、飞书 Open API（已有鉴权模式）、Windows 任务计划程序（开机自启）

## Global Constraints

- PowerShell 脚本必须全部 ASCII 字符源码（PS5.1 编码安全，同 feishu-update.ps1 惯例）
- 飞书 AppId=`cli_aab22ba31178dbd5`、AppToken=`IRuJbK8NeaWNo0soKQucMFjhnXc`、TableId=`tblQNuRPnT3Ed59E`
- Secrets 路径：`G:\我的云端硬盘\海外客户获取\scripts\secrets.env`
- 主表路径：`G:\我的云端硬盘\客户库\overseas-leads-master.csv`
- 草稿目录：`G:\我的云端硬盘\客户库\drafts\`
- Runs 目录：`G:\我的云端硬盘\客户库\runs\`
- Skill 目录：`C:\Users\Administrator\.claude\skills\kerun-outreach-email\`
- Web 服务器端口：7788
- 草稿 URL 格式：`http://localhost:7788/draft/<URL编码公司名>`
- Workflow 脚本不得使用 `new Date()`、`Date.now()`、`Math.random()`（不兼容 resume）

---

## 文件结构

```
C:\Users\Administrator\.claude\skills\kerun-outreach-email\
  scripts\
    select-targets.ps1         [新建] 从主表过滤待起草公司
    select-targets.tests.ps1   [新建] 单元测试
    write-drafts.ps1           [新建] 把工作流返回 JSON 写成 .md 文件
    write-drafts.tests.ps1     [新建] 单元测试
    feishu-mark-drafted.ps1    [新建] 更新飞书跟进状态 + 开发信链接

C:\Users\Administrator\Desktop\外贸业务开发软件\
  draft-viewer\
    server.py                  [新建] Flask 服务主体
    requirements.txt           [新建] flask, markdown2
    start.bat                  [新建] 任务计划程序启动脚本
    templates\
      index.html               [新建] 草稿列表页
      draft.html               [新建] 单封邮件页

G:\我的云端硬盘\海外客户获取\
  workflows\
    master-pipeline.workflow.js [新建] 串联主工作流
  scripts\
    feishu-beautify-config.json [修改] 添加"已起草"选项

飞书多维表格（手动操作，Task 0）：
  - 跟进状态单选加入"已起草"
  - 新增"开发信链接"文本字段
```

---

## 前置手动步骤（Task 0，不写代码，用户在飞书 UI 操作）

- [ ] 打开飞书多维表格，找到"跟进状态"单选字段，编辑选项，添加"已起草"（颜色自选）
- [ ] 在同一张表中新增一列，字段名**开发信链接**，类型选"文本"（普通文本即可，飞书会自动识别 http:// 为可点链接）
- [ ] 操作完成后告知，继续后续任务

---

## Task 1: select-targets.ps1

**Files:**
- Create: `C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\select-targets.ps1`
- Create: `C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\select-targets.tests.ps1`

**Interfaces:**
- Consumes: `$Master`（主表 CSV 路径）、`$DraftsDir`（草稿目录，可选）、`-IncludeExisting`（强制重写开关）、`$CompanyName`（点名模式）
- Produces: 标准输出 JSON 数组，每项为主表 CSV 的一行对象（含 companyName, matchScore, email, customerType 等所有字段）

- [ ] **Step 1: 写测试文件**

创建 `select-targets.tests.ps1`：

```powershell
# select-targets.tests.ps1  (ASCII-only source)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$tmp  = Join-Path $env:TEMP ("sel-test-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$master   = Join-Path $tmp 'master.csv'
$drafts   = Join-Path $tmp 'drafts'
New-Item -ItemType Directory -Force -Path $drafts | Out-Null

# Build test CSV (header + 6 rows)
@"
companyName,matchScore,email,customerType,country,notes
AlphaEPC,A,alpha@alpha.ng,EPC,Nigeria,good
BetaDist,B,beta@beta.ng,Distributor,South Africa,ok
GammaC,C,gamma@gamma.ng,EPC,Nigeria,low
DeltaNoEmail,A,,EPC,Nigeria,no email
EpsilonCompetitor,A,eps@eps.ng,Manufacturer,Nigeria,competitor
ZetaAlreadyDrafted,A,zeta@zeta.ng,EPC,Nigeria,drafted
"@ | Out-File -FilePath $master -Encoding UTF8

# Pre-create a draft for ZetaAlreadyDrafted
"draft content" | Out-File (Join-Path $drafts "ZetaAlreadyDrafted.md") -Encoding UTF8

$sut = Join-Path $here 'select-targets.ps1'

# Test 1: default batch mode - A/B with email, non-competitor, no existing draft
$out = & $sut -Master $master -DraftsDir $drafts | ConvertFrom-Json
if ($out.Count -ne 2) { throw "FAIL T1: expected 2, got $($out.Count)" }
$names = $out | ForEach-Object { $_.companyName }
if ('AlphaEPC' -notin $names) { throw "FAIL T1: AlphaEPC missing" }
if ('BetaDist' -notin $names) { throw "FAIL T1: BetaDist missing" }
Write-Host "PASS T1: batch mode filters correctly (2 companies)"

# Test 2: -IncludeExisting includes ZetaAlreadyDrafted
$out2 = & $sut -Master $master -DraftsDir $drafts -IncludeExisting | ConvertFrom-Json
$names2 = $out2 | ForEach-Object { $_.companyName }
if ('ZetaAlreadyDrafted' -notin $names2) { throw "FAIL T2: ZetaAlreadyDrafted should be included with -IncludeExisting" }
Write-Host "PASS T2: -IncludeExisting includes already-drafted companies"

# Test 3: -CompanyName bypasses A/B filter, returns C-grade
$out3 = & $sut -Master $master -CompanyName "GammaC" | ConvertFrom-Json
if ($out3.Count -ne 1) { throw "FAIL T3: expected 1, got $($out3.Count)" }
if ($out3[0].companyName -ne 'GammaC') { throw "FAIL T3: wrong company" }
Write-Host "PASS T3: -CompanyName returns C-grade company"

# Test 4: output is always a JSON array (single result)
$out4 = & $sut -Master $master -CompanyName "AlphaEPC" | ConvertFrom-Json
if ($out4 -isnot [array] -and $out4.Count -ne 1) { throw "FAIL T4: single result should still be array" }
Write-Host "PASS T4: single result is still JSON array"

Remove-Item -Recurse -Force $tmp
Write-Host "ALL PASS: select-targets"
```

- [ ] **Step 2: 运行测试，确认失败**

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\select-targets.tests.ps1"
```

预期：报错 `select-targets.ps1 not found` 或类似。

- [ ] **Step 3: 写实现**

创建 `select-targets.ps1`：

```powershell
# select-targets.ps1  (ASCII-only source)
# Output JSON array of companies to generate outreach emails for.
# Default: A/B grade + has email + not competitor/manufacturer + no existing draft.
# -CompanyName: point mode - bypass A/B filter, return matching company.
param(
    [Parameter(Mandatory=$true)][string]$Master,
    [string]$DraftsDir    = "",
    [switch]$IncludeExisting,
    [string]$CompanyName  = ""
)
$ErrorActionPreference = 'Stop'
if (-not (Test-Path $Master)) { throw "Master CSV not found: $Master" }
$rows = @(Import-Csv $Master -Encoding UTF8)

if ($CompanyName) {
    $targets = @($rows | Where-Object { $_.companyName -like "*$CompanyName*" })
} else {
    $targets = @($rows | Where-Object {
        ($_.matchScore -eq 'A' -or $_.matchScore -eq 'B') -and
        $_.email -ne '' -and
        $_.customerType -notmatch 'Competitor|Manufacturer|'
    })
    if (-not $IncludeExisting -and $DraftsDir -and (Test-Path $DraftsDir)) {
        $existing = @(Get-ChildItem $DraftsDir -Filter "*.md" | ForEach-Object {
            [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
        })
        if ($existing.Count -gt 0) {
            $targets = @($targets | Where-Object { $_.companyName -notin $existing })
        }
    }
}

# Build JSON array that is always an array even for 0 or 1 items (PS5.1 safe)
if ($targets.Count -eq 0) { "[]"; exit 0 }
$items = $targets | ForEach-Object { $_ | ConvertTo-Json -Depth 5 -Compress }
"[" + ($items -join ",") + "]"
```

- [ ] **Step 4: 运行测试，确认通过**

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\select-targets.tests.ps1"
```

预期：`ALL PASS: select-targets`

- [ ] **Step 5: Commit**

```powershell
git -C "C:\Users\Administrator\.claude" add skills/kerun-outreach-email/scripts/select-targets.ps1 skills/kerun-outreach-email/scripts/select-targets.tests.ps1
git -C "C:\Users\Administrator\.claude" commit -m "feat: add select-targets.ps1 with batch/point-name modes"
```

---

## Task 2: write-drafts.ps1

**Files:**
- Create: `C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\write-drafts.ps1`
- Create: `C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\write-drafts.tests.ps1`

**Interfaces:**
- Consumes: `$DraftsJson`（workflow 返回的 JSON 文件路径，结构为 `{ drafts: [{company, draftMarkdown, ...}] }`）、`$DraftsDir`（输出目录）
- Produces: 每家公司在 `$DraftsDir` 下生成 `<公司名>.md`（公司名中非法字符替换为 `_`）；标准输出 JSON `{ written, skipped, dir }`

- [ ] **Step 1: 写测试**

创建 `write-drafts.tests.ps1`：

```powershell
# write-drafts.tests.ps1  (ASCII-only source)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$tmp  = Join-Path $env:TEMP ("wd-test-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$draftsDir = Join-Path $tmp 'drafts'
$jsonFile  = Join-Path $tmp 'result.json'

# Workflow output JSON fixture
@'
{
  "drafts": [
    { "company": "Etco Nigeria", "draftMarkdown": "# Subject\n\nDear Team,\n\nTest body.\n", "pass": true },
    { "company": "Bad/Name:Co", "draftMarkdown": "# Subject\n\nAnother body.\n", "pass": true },
    { "company": "NoDraft", "draftMarkdown": "", "pass": false }
  ],
  "stats": { "total": 3, "drafted": 2, "passed": 2, "flagged": 0 }
}
'@ | Out-File -FilePath $jsonFile -Encoding UTF8

$sut = Join-Path $here 'write-drafts.ps1'

$resultJson = & $sut -DraftsJson $jsonFile -DraftsDir $draftsDir
$result = $resultJson | ConvertFrom-Json

# T1: creates drafts dir
if (-not (Test-Path $draftsDir)) { throw "FAIL T1: drafts dir not created" }
Write-Host "PASS T1: drafts directory created"

# T2: writes 2 .md files (NoDraft skipped)
$files = @(Get-ChildItem $draftsDir -Filter "*.md")
if ($files.Count -ne 2) { throw "FAIL T2: expected 2 files, got $($files.Count)" }
Write-Host "PASS T2: 2 files written, 1 skipped"

# T3: illegal characters replaced with _
$badFile = Join-Path $draftsDir "Bad_Name_Co.md"
if (-not (Test-Path $badFile)) { throw "FAIL T3: illegal chars not sanitized, expected Bad_Name_Co.md" }
Write-Host "PASS T3: illegal characters sanitized in filename"

# T4: content written correctly (UTF-8)
$content = Get-Content (Join-Path $draftsDir "Etco Nigeria.md") -Raw -Encoding UTF8
if ($content -notmatch 'Dear Team') { throw "FAIL T4: content not written correctly" }
Write-Host "PASS T4: file content correct"

# T5: result JSON has correct counts
if ($result.written -ne 2) { throw "FAIL T5: written count wrong, got $($result.written)" }
if ($result.skipped -ne 1) { throw "FAIL T5: skipped count wrong, got $($result.skipped)" }
Write-Host "PASS T5: result JSON counts correct"

Remove-Item -Recurse -Force $tmp
Write-Host "ALL PASS: write-drafts"
```

- [ ] **Step 2: 运行测试，确认失败**

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\write-drafts.tests.ps1"
```

- [ ] **Step 3: 写实现**

创建 `write-drafts.ps1`：

```powershell
# write-drafts.ps1  (ASCII-only source)
# Read workflow output JSON, write each draftMarkdown to a .md file.
param(
    [Parameter(Mandatory=$true)][string]$DraftsJson,
    [Parameter(Mandatory=$true)][string]$DraftsDir
)
$ErrorActionPreference = 'Stop'
if (-not (Test-Path $DraftsJson)) { throw "DraftsJson not found: $DraftsJson" }
if (-not (Test-Path $DraftsDir)) { New-Item -ItemType Directory -Force -Path $DraftsDir | Out-Null }

$data    = Get-Content $DraftsJson -Raw -Encoding UTF8 | ConvertFrom-Json
$written = 0; $skipped = 0

foreach ($draft in $data.drafts) {
    if (-not $draft.draftMarkdown) { $skipped++; continue }
    $safeName = $draft.company -replace '[\\/:*?"<>|]', '_'
    $path     = Join-Path $DraftsDir "$safeName.md"
    [System.IO.File]::WriteAllText($path, $draft.draftMarkdown, [System.Text.Encoding]::UTF8)
    Write-Host "Written: $path"
    $written++
}
Write-Host "Done: $written written, $skipped skipped"
@{ written = $written; skipped = $skipped; dir = $DraftsDir } | ConvertTo-Json -Compress
```

- [ ] **Step 4: 运行测试，确认通过**

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\write-drafts.tests.ps1"
```

预期：`ALL PASS: write-drafts`

- [ ] **Step 5: Commit**

```powershell
git -C "C:\Users\Administrator\.claude" add skills/kerun-outreach-email/scripts/write-drafts.ps1 skills/kerun-outreach-email/scripts/write-drafts.tests.ps1
git -C "C:\Users\Administrator\.claude" commit -m "feat: add write-drafts.ps1 to save workflow output as .md files"
```

---

## Task 3: feishu-mark-drafted.ps1 + 更新 feishu-beautify-config.json

**Files:**
- Create: `C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\feishu-mark-drafted.ps1`
- Modify: `G:\我的云端硬盘\海外客户获取\scripts\feishu-beautify-config.json`

**Interfaces:**
- Consumes: `$DraftsJson`（write-drafts 之后同一个 JSON 文件）、`$SecretFrom`（secrets.env 路径）
- Produces: 飞书表格中匹配公司行的"跟进状态"→"已起草"、"开发信链接"→`http://localhost:7788/draft/<URL编码名>`

**前提：** Task 0 的手动步骤已完成（飞书已有"已起草"选项和"开发信链接"字段）。

- [ ] **Step 1: 更新 feishu-beautify-config.json，加入"已起草"选项**

修改 `G:\我的云端硬盘\海外客户获取\scripts\feishu-beautify-config.json`：

```json
{
  "note": "字段美化配置：把文本字段转成带颜色的单选/数字/日期。options 为固定可选项；deriveFromData=true 则从现有数据自动取值。",
  "singleSelect": [
    { "cn": "匹配度",   "options": ["A", "B", "C"] },
    { "cn": "客户类型", "deriveFromData": true },
    { "cn": "国家",     "deriveFromData": true },
    { "cn": "跟进状态", "options": ["未跟进", "已起草", "已发开发信", "已回复", "报价中", "成交", "搁置"] }
  ],
  "number": ["跟进次数"],
  "date": ["发现日期"]
}
```

- [ ] **Step 2: 创建 feishu-mark-drafted.ps1**

```powershell
# feishu-mark-drafted.ps1  (ASCII-only source)
# Mark drafted companies in Feishu: set followUpStatus="drafted" and draftUrl.
param(
    [Parameter(Mandatory=$true)][string]$DraftsJson,
    [Parameter(Mandatory=$true)][string]$SecretFrom,
    [string]$DraftViewerBase = "http://localhost:7788/draft",
    [string]$AppId    = "cli_aab22ba31178dbd5",
    [string]$AppToken = "IRuJbK8NeaWNo0soKQucMFjhnXc",
    [string]$TableId  = "tblQNuRPnT3Ed59E"
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = "https://open.feishu.cn/open-apis"

function FS-Call($method, $uri, $obj, $headers) {
    $json  = $obj | ConvertTo-Json -Depth 10 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($json)
    return Invoke-RestMethod -Method $method -Uri $uri -Headers $headers `
        -ContentType "application/json; charset=utf-8" -Body $bytes
}

# Auth
$m         = Select-String -Path $SecretFrom -Pattern 'APP_SECRET\s*=\s*"([^"]+)"'
$AppSecret = $m.Matches[0].Groups[1].Value
$tok       = FS-Call 'Post' "$base/auth/v3/tenant_access_token/internal/" @{app_id=$AppId;app_secret=$AppSecret} @{}
if ($tok.code -ne 0) { throw "token error $($tok.code) $($tok.msg)" }
$hdr = @{Authorization="Bearer $($tok.tenant_access_token)"}

# Load drafted companies from JSON
$data   = Get-Content $DraftsJson -Raw -Encoding UTF8 | ConvertFrom-Json
$drafts = @($data.drafts | Where-Object { $_.company })

# Read all Feishu records -> map companyName -> record_id
$map = @{}; $pt = ""
do {
    $u = "$base/bitable/v1/apps/$AppToken/tables/$TableId/records?page_size=500"
    if ($pt) { $u += "&page_token=$pt" }
    $lr = Invoke-RestMethod -Method Get -Uri $u -Headers $hdr
    if ($lr.code -ne 0) { throw "list error $($lr.code) $($lr.msg)" }
    foreach ($it in $lr.data.items) {
        $k = "$($it.fields.'公司名')"
        if ($k) { $map[$k] = $it.record_id }
    }
    $pt = $lr.data.page_token; $hm = $lr.data.has_more
} while ($hm)
Write-Host "Feishu records loaded: $($map.Count)"

# Build batch update payload
$updates = @(); $miss = @()
foreach ($draft in $drafts) {
    $company = $draft.company
    if (-not $map.ContainsKey($company)) { $miss += $company; continue }
    $encodedName = [Uri]::EscapeDataString($company)
    $updates += @{
        record_id = $map[$company]
        fields    = @{
            "跟进状态"  = "已起草"
            "开发信链接" = "$DraftViewerBase/$encodedName"
        }
    }
}
if ($miss.Count) { Write-Host "UNMATCHED (not in Feishu): $($miss -join ', ')" }
if ($updates.Count -eq 0) { Write-Host "Nothing to update"; exit 0 }

# Batch update in chunks of 500
for ($i = 0; $i -lt $updates.Count; $i += 500) {
    $e  = [Math]::Min($i + 499, $updates.Count - 1)
    $bu = FS-Call 'Post' "$base/bitable/v1/apps/$AppToken/tables/$TableId/records/batch_update" `
            @{records = @($updates[$i..$e])} $hdr
    if ($bu.code -ne 0) { throw "batch_update error $($bu.code) $($bu.msg)" }
}
Write-Host "Marked $($updates.Count) companies as drafted in Feishu"
```

- [ ] **Step 3: 手动验证（先单家测试）**

找飞书表格里任意一家 A/B 级公司，手动确认"已起草"选项已存在、"开发信链接"字段已存在，然后运行：

```powershell
# 先用已有的某个 outreach run JSON 文件测试（单家）
$testJson = "G:\我的云端硬盘\客户库\runs\outreach-20260622-sample.json"
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\.claude\skills\kerun-outreach-email\scripts\feishu-mark-drafted.ps1" `
  -DraftsJson $testJson `
  -SecretFrom "G:\我的云端硬盘\海外客户获取\scripts\secrets.env"
```

到飞书看该公司行"跟进状态"变为"已起草"、"开发信链接"字段有 `http://localhost:7788/draft/...`。

- [ ] **Step 4: Commit**

```powershell
git -C "C:\Users\Administrator\.claude" add skills/kerun-outreach-email/scripts/feishu-mark-drafted.ps1
git -C "C:\Users\Administrator\.claude" commit -m "feat: add feishu-mark-drafted.ps1 to update status and draft URL"
git -C "G:\我的云端硬盘\海外客户获取" add scripts/feishu-beautify-config.json
git -C "G:\我的云端硬盘\海外客户获取" commit -m "feat: add drafted status option to feishu-beautify-config"
```

---

## Task 4: Draft Viewer Web 服务器

**Files:**
- Create: `C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\server.py`
- Create: `C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\requirements.txt`
- Create: `C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\start.bat`
- Create: `C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\templates\index.html`
- Create: `C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\templates\draft.html`

**Interfaces:**
- `GET /` → 列出所有草稿（链接列表页）
- `GET /draft/<company_name>` → 渲染该公司的 .md 草稿为 HTML
- 404 → 草稿不存在时返回错误页

- [ ] **Step 1: 安装依赖**

```powershell
pip install flask markdown2
```

- [ ] **Step 2: 创建 requirements.txt**

```
flask>=2.3.0
markdown2>=2.4.0
```

- [ ] **Step 3: 创建 server.py**

```python
import os
import urllib.parse
import markdown2
from flask import Flask, render_template, abort

app = Flask(__name__)

DRAFTS_DIR = os.environ.get(
    "DRAFTS_DIR",
    r"G:\我的云端硬盘\客户库\drafts"
)
PORT = int(os.environ.get("PORT", 7788))


def list_drafts():
    if not os.path.isdir(DRAFTS_DIR):
        return []
    return sorted(
        f[:-3] for f in os.listdir(DRAFTS_DIR) if f.endswith(".md")
    )


def read_draft_md(company_name):
    path = os.path.join(DRAFTS_DIR, company_name + ".md")
    if not os.path.isfile(path):
        return None
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def strip_frontmatter(text):
    if text.startswith("---"):
        parts = text.split("---", 2)
        if len(parts) >= 3:
            return parts[2].strip()
    return text


@app.route("/")
def index():
    drafts = [
        {"name": d, "url": "/draft/" + urllib.parse.quote(d)}
        for d in list_drafts()
    ]
    return render_template("index.html", drafts=drafts)


@app.route("/draft/<path:company_name>")
def view_draft(company_name):
    raw = read_draft_md(company_name)
    if raw is None:
        abort(404)
    body = strip_frontmatter(raw)
    html = markdown2.markdown(
        body,
        extras=["fenced-code-blocks", "tables", "break-on-newline"]
    )
    return render_template("draft.html", company=company_name, content=html)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=PORT, debug=False)
```

- [ ] **Step 4: 创建 templates/index.html**

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8">
  <title>开发信草稿列表</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 800px; margin: 48px auto; padding: 0 24px; color: #222; }
    h1 { font-size: 1.4em; border-bottom: 2px solid #eee; padding-bottom: 12px; }
    .count { color: #999; font-size: 0.9em; margin-bottom: 24px; }
    ul { list-style: none; padding: 0; margin: 0; }
    li { padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
    a { color: #0055cc; text-decoration: none; font-size: 0.95em; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>开发信草稿</h1>
  <p class="count">共 {{ drafts|length }} 份</p>
  <ul>
    {% for d in drafts %}
    <li><a href="{{ d.url }}">{{ d.name }}</a></li>
    {% endfor %}
  </ul>
</body>
</html>
```

- [ ] **Step 5: 创建 templates/draft.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{{ company }}</title>
  <style>
    body { font-family: Georgia, 'Times New Roman', serif; max-width: 680px; margin: 48px auto; padding: 0 24px; color: #1a1a1a; line-height: 1.75; }
    .nav { font-family: sans-serif; font-size: 0.82em; margin-bottom: 32px; }
    .nav a { color: #0055cc; text-decoration: none; }
    .nav a:hover { text-decoration: underline; }
    .company { font-family: sans-serif; font-size: 1em; color: #666; margin-bottom: 28px; font-weight: 600; letter-spacing: 0.02em; }
    h2 { font-family: sans-serif; font-size: 0.95em; font-weight: 700; color: #444; text-transform: uppercase; letter-spacing: 0.05em; margin: 32px 0 8px; border-top: 1px solid #eee; padding-top: 24px; }
    p { margin: 0 0 14px; }
    hr { border: none; border-top: 1px solid #e8e8e8; margin: 28px 0; }
    ol, ul { padding-left: 20px; }
    li { margin-bottom: 6px; }
  </style>
</head>
<body>
  <div class="nav"><a href="/">← 所有草稿</a></div>
  <div class="company">{{ company }}</div>
  {{ content|safe }}
</body>
</html>
```

- [ ] **Step 6: 创建 start.bat**

```bat
@echo off
cd /d "C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer"
python server.py
```

- [ ] **Step 7: 测试服务器**

```powershell
# 在一个终端启动
python "C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\server.py"
```

打开浏览器访问 `http://localhost:7788`，确认能看到草稿列表。  
点击列表中任意一家，确认邮件内容正确渲染（有标题、正文，无 `---` frontmatter 符号）。

- [ ] **Step 8: Commit**

```powershell
git -C "C:\Users\Administrator\Desktop\外贸业务开发软件" add draft-viewer/
git -C "C:\Users\Administrator\Desktop\外贸业务开发软件" commit -m "feat: add draft-viewer Flask server for email browsing"
```

---

## Task 5: Windows 开机自启

**Files:** 无新文件，通过任务计划程序配置。

- [ ] **Step 1: 创建任务计划**

在 PowerShell（以管理员身份运行）执行：

```powershell
$action  = New-ScheduledTaskAction -Execute "cmd.exe" `
    -Argument '/c "C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer\start.bat"' `
    -WorkingDirectory "C:\Users\Administrator\Desktop\外贸业务开发软件\draft-viewer"
$trigger = New-ScheduledTaskTrigger -AtLogon -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit (New-TimeSpan -Hours 0) -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1)
Register-ScheduledTask -TaskName "DraftViewer" -Action $action -Trigger $trigger -Settings $settings -RunLevel Highest -Force
```

- [ ] **Step 2: 立即测试启动**

```powershell
Start-ScheduledTask -TaskName "DraftViewer"
Start-Sleep -Seconds 3
# 验证端口已监听
netstat -ano | findstr ":7788"
```

预期：能看到 LISTENING 状态的 7788 端口。

- [ ] **Step 3: 验证**

访问 `http://localhost:7788`，确认页面正常。重启电脑后再验证一次。

---

## Task 6: master-pipeline.workflow.js

**Files:**
- Create: `G:\我的云端硬盘\海外客户获取\workflows\master-pipeline.workflow.js`

**Interfaces:**
- Consumes: `args = { dateStr: "20260624", countries?: [...], customerTypes?: [...], perCountryPerType?: 8 }`
- Produces: `{ status, drafted, passed, flagged, runFile }`
- `countries` 为空时跳过 lead-finder，直接从现有主表起草

- [ ] **Step 1: 创建工作流**

```javascript
export const meta = {
  name: 'master-pipeline',
  description: '全流程：抓取海外客户 → A/B 级自动生成开发信 → 落盘 → 更新飞书',
  phases: [
    { title: '抓取客户' },
    { title: '生成开发信' },
    { title: '落盘 & 更新飞书' },
  ],
}

const SKILL_DIR   = 'C:\\Users\\Administrator\\.claude\\skills\\kerun-outreach-email'
const DRAFTS_DIR  = 'G:\\我的云端硬盘\\客户库\\drafts'
const RUNS_DIR    = 'G:\\我的云端硬盘\\客户库\\runs'
const SECRETS     = 'G:\\我的云端硬盘\\海外客户获取\\scripts\\secrets.env'
const SELECT_PS1  = SKILL_DIR + '\\scripts\\select-targets.ps1'
const WRITE_PS1   = SKILL_DIR + '\\scripts\\write-drafts.ps1'
const MARK_PS1    = SKILL_DIR + '\\scripts\\feishu-mark-drafted.ps1'
const MASTER_CSV  = 'G:\\我的云端硬盘\\客户库\\overseas-leads-master.csv'

let A = {}
try { A = (typeof args === 'string') ? JSON.parse(args) : (args && typeof args === 'object' ? args : {}) } catch(e) { A = {} }
if (!A.dateStr) return { error: 'args.dateStr is required, e.g. "20260624"' }
const dateStr = A.dateStr

// Phase 1: optionally run lead-finder to scrape new companies
phase('抓取客户')
if (A.countries && A.countries.length) {
  const finderResult = await workflow(
    { scriptPath: 'G:\\我的云端硬盘\\海外客户获取\\workflows\\lead-finder-v2.workflow.js' },
    { countries: A.countries, customerTypes: A.customerTypes || ['EPC', '经销商'], perCountryPerType: A.perCountryPerType || 8 }
  )
  const found = (finderResult && finderResult.leads) ? finderResult.leads.length : 0
  log(`抓取完成：${found} 家`)
} else {
  log('未传 countries，跳过抓取，直接用现有主表')
}

// Phase 2: select A/B targets and run outreach workflow
phase('生成开发信')
const selectedRaw = await agent(
  `用 Bash 工具运行以下 PowerShell 命令，然后把命令的标准输出原样返回（不要加解释）：\n` +
  `powershell -ExecutionPolicy Bypass -File "${SELECT_PS1}" -Master "${MASTER_CSV}" -DraftsDir "${DRAFTS_DIR}"`,
  { label: '过滤目标公司', phase: '生成开发信' }
)

let companies = []
try { companies = JSON.parse(selectedRaw) } catch(e) {
  return { error: '过滤脚本输出解析失败', raw: selectedRaw }
}
if (!companies.length) {
  log('无待起草公司（全部已有草稿或无 A/B 级）')
  return { status: 'nothing-to-do' }
}
log(`待起草：${companies.length} 家`)

const outreachResult = await workflow(
  { scriptPath: SKILL_DIR + '\\workflows\\outreach-email.workflow.js' },
  { companies, dateStr }
)

// Phase 3: write files and update feishu
phase('落盘 & 更新飞书')
const runFile = RUNS_DIR + '\\outreach-' + dateStr + '-auto.json'
await agent(
  `按顺序完成以下 3 步，每步用 Bash 工具执行，全部成功后回复 "done"：\n\n` +
  `步骤 1：用 Write 工具把以下 JSON 写入文件 ${runFile}（编码 UTF-8）：\n` +
  JSON.stringify(outreachResult) + '\n\n' +
  `步骤 2：运行：powershell -ExecutionPolicy Bypass -File "${WRITE_PS1}" ` +
  `-DraftsJson "${runFile}" -DraftsDir "${DRAFTS_DIR}"\n\n` +
  `步骤 3：运行：powershell -ExecutionPolicy Bypass -File "${MARK_PS1}" ` +
  `-DraftsJson "${runFile}" -SecretFrom "${SECRETS}"`,
  { label: '落盘 & 更新飞书', phase: '落盘 & 更新飞书' }
)

const s = (outreachResult && outreachResult.stats) ? outreachResult.stats : {}
return {
  status:  'complete',
  drafted: s.drafted  || companies.length,
  passed:  s.passed,
  flagged: s.flagged,
  runFile,
}
```

- [ ] **Step 2: dryRun 验证（不花 token）**

在对话中运行 Workflow 工具，传入：

```json
{ "dateStr": "20260624" }
```

启动 `master-pipeline.workflow.js`。预期：先打印"未传 countries，跳过抓取"，然后调用 select-targets.ps1 过滤主表，如有待起草公司则继续。

- [ ] **Step 3: Commit**

```powershell
git -C "G:\我的云端硬盘\海外客户获取" add workflows/master-pipeline.workflow.js
git -C "G:\我的云端硬盘\海外客户获取" commit -m "feat: add master-pipeline workflow chaining lead-finder and outreach"
```

---

## 验收标准

1. 运行 `select-targets.tests.ps1` → ALL PASS
2. 运行 `write-drafts.tests.ps1` → ALL PASS
3. 访问 `http://localhost:7788` → 看到草稿列表
4. 点击任意草稿链接 → 浏览器展示排版好的英文邮件，无 frontmatter 符号
5. 飞书表格中，已起草公司：跟进状态="已起草"，开发信链接可点击跳到浏览器
6. 重启电脑后，不需要任何手动操作，`http://localhost:7788` 仍然可访问

---

## 执行顺序建议

Task 0（手动）→ Task 1 → Task 2 → Task 3 → Task 4 → Task 5 → Task 6

Task 3 的手动验证依赖 Task 0 已完成（飞书字段已存在）。其余任务互相独立，Task 4/5 可与 Task 1/2/3 并行。
