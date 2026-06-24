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
