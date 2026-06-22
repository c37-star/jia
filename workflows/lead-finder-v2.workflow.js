export const meta = {
  name: 'lead-finder-v2',
  description: '免费公开源批量获取海外真实客户，直接输出电气专业中文+简写标签，含禁止编造护栏',
  phases: [
    { title: '搜索规划' },
    { title: '并行发现' },
    { title: '抓取提取打分' },
  ],
}

// ---------- 配置 ----------
const REGION_LANG = {
  '哈萨克斯坦': ['en', 'ru'], '乌兹别克斯坦': ['en', 'ru'], '土库曼斯坦': ['en', 'ru'],
  '吉尔吉斯斯坦': ['en', 'ru'], '塔吉克斯坦': ['en', 'ru'],
  '尼日利亚': ['en'], '南非': ['en'], '肯尼亚': ['en'], '加纳': ['en'],
  '安哥拉': ['pt', 'en'], '埃及': ['ar', 'en'], '摩洛哥': ['fr', 'en'],
  '科特迪瓦': ['fr', 'en'], '塞内加尔': ['fr', 'en'],
}
const DEFAULT_LANG = ['en']

const COUNTRY_NAME = {
  '哈萨克斯坦': { en: 'Kazakhstan', ru: 'Казахстан' },
  '乌兹别克斯坦': { en: 'Uzbekistan', ru: 'Узбекистан' },
  '土库曼斯坦': { en: 'Turkmenistan', ru: 'Туркменистан' },
  '吉尔吉斯斯坦': { en: 'Kyrgyzstan', ru: 'Кыргызстан' },
  '塔吉克斯坦': { en: 'Tajikistan', ru: 'Таджикистан' },
  '尼日利亚': { en: 'Nigeria' }, '南非': { en: 'South Africa' },
  '肯尼亚': { en: 'Kenya' }, '加纳': { en: 'Ghana' },
  '安哥拉': { en: 'Angola', pt: 'Angola' },
  '埃及': { en: 'Egypt', ar: 'مصر' },
  '摩洛哥': { en: 'Morocco', fr: 'Maroc' },
  '科特迪瓦': { en: "Côte d'Ivoire", fr: "Côte d'Ivoire" },
  '塞内加尔': { en: 'Senegal', fr: 'Sénégal' },
}
function nameFor(country, lang) {
  const n = COUNTRY_NAME[country]
  if (!n) return country
  return n[lang] || n.en || country
}

const CUSTOMER_TYPE_DESC = {
  'EPC': '电力/输配电/新能源领域的 EPC 工程总包商、项目承包商（采购变压器、成套设备用于工程）',
  '经销商': '电气设备经销商、进口商、批发商、贸易商（采购/分销变压器等设备）',
}

const KW = {
  en: { core: 'transformer electrical equipment power distribution', 'EPC': 'EPC contractor power substation', '经销商': 'distributor importer supplier' },
  ru: { core: 'трансформатор электрооборудование', 'EPC': 'EPC подрядчик подстанция', '经销商': 'дистрибьютор поставщик импортер' },
  fr: { core: 'transformateur équipement électrique', 'EPC': 'EPC entrepreneur poste électrique', '经销商': 'distributeur importateur fournisseur' },
  pt: { core: 'transformador equipamento elétrico', 'EPC': 'EPC empreiteiro subestação', '经销商': 'distribuidor importador fornecedor' },
  ar: { core: 'محول كهربائي معدات كهربائية', 'EPC': 'مقاول EPC محطة فرعية', '经销商': 'موزع مستورد مورد' },
}
function langsFor(c) { return REGION_LANG[c] || DEFAULT_LANG }
function buildQueries(country, ct) {
  const out = []
  for (const lang of langsFor(country)) {
    const k = KW[lang] || KW.en
    const c = nameFor(country, lang)
    out.push(`${c} ${k.core} ${k[ct]}`)
    out.push(`${c} ${k[ct]} ${k.core} company list`)
  }
  return out
}
function buildTasks(a) {
  const tasks = []
  for (const country of a.countries) for (const ct of a.customerTypes) {
    tasks.push({ country, customerType: ct, langs: langsFor(country), queries: buildQueries(country, ct) })
  }
  return tasks
}

// 去重
function domainOf(u) { if (!u) return ''; const m = String(u).toLowerCase().match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/); return m ? m[1] : '' }
function normName(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9Ѐ-ӿ؀-ۿ]/g, '') }
function dedupeKey(x) { return domainOf(x.website) || normName(x.companyName) }
function dedupe(list) { const seen = new Set(), out = []; for (const x of list) { const k = dedupeKey(x); if (k && !seen.has(k)) { seen.add(k); out.push(x) } } return out }

const CANDIDATE_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: { candidates: { type: 'array', items: {
    type: 'object', additionalProperties: false,
    properties: { companyName: { type: 'string' }, city: { type: 'string' }, website: { type: 'string' }, sourceUrl: { type: 'string' } },
    required: ['companyName', 'website', 'sourceUrl'] } } },
  required: ['candidates'],
}

const LEAD_ZH_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    companyName: { type: 'string' }, customerType: { type: 'string' }, matchScore: { type: 'string', enum: ['A', 'B', 'C'] },
    country: { type: 'string' }, city: { type: 'string' }, companySize: { type: 'string' },
    contactName: { type: 'string' }, contactTitle: { type: 'string' }, email: { type: 'string' }, whatsapp: { type: 'string' },
    equipmentType: { type: 'string' }, marketCoverage: { type: 'string' }, industryStanding: { type: 'string' },
    sourceUrl: { type: 'string' }, notes: { type: 'string' },
  },
  required: ['companyName', 'customerType', 'country', 'matchScore', 'sourceUrl'],
}

// ---------- 主流程 ----------
let A = {}
try { if (typeof args === 'string') A = JSON.parse(args); else if (args && typeof args === 'object') A = args } catch (e) { A = {} }
const countries = Array.isArray(A.countries) ? A.countries : []
const customerTypes = Array.isArray(A.customerTypes) ? A.customerTypes : []
const perCountryPerType = A.perCountryPerType || 8
if (!countries.length || !customerTypes.length) return { error: 'args.countries 或 args.customerTypes 为空', receivedArgs: (typeof args !== 'undefined' ? args : null) }

phase('搜索规划')
const tasks = buildTasks({ countries, customerTypes })
log(`规划 ${tasks.length} 个搜索任务`)
if (A.dryRun) return { tasks }

phase('并行发现')
const GUARD = '【禁止编造】只列出你通过真实联网搜索确认存在的公司；不得编造公司名或网址；不确定就不要列。'
const perTask = await parallel(tasks.map(t => () =>
  agent(
    `你是外贸线索调研员。用 ${t.langs.join('、')} 语言在公开网络（搜索引擎、谷歌地图、B2B 平台、行业目录）查找【${t.country}】的【${CUSTOMER_TYPE_DESC[t.customerType]}】，目标约 ${perCountryPerType} 家，且与变压器/输配电/电气设备相关。\n参考查询词：${t.queries.join(' | ')}\n必须真正调用联网搜索与网页读取。${GUARD}\n每家给：公司名、城市、官网URL、信息来源URL。返回 JSON。`,
    { label: `发现:${t.country}/${t.customerType}`, phase: '并行发现', schema: CANDIDATE_SCHEMA, agentType: 'Explore', model: 'sonnet' }
  ).then(r => (r?.candidates || []).map(c => ({ ...c, country: t.country, customerType: t.customerType })))
)).then(a => a.filter(Boolean).flat())
const cands = dedupe(perTask)
log(`候选 ${cands.length} 家（去重后）`)

phase('抓取提取打分')
const leads = await pipeline(cands,
  (cand) => agent(
    `打开并真实阅读公司官网：${cand.website}（About/Contact/Products 页）。公司名约「${cand.companyName}」，国家 ${cand.country}。\n` +
    `背景：我方是中国变压器/输配电设备出口商（科润智控），要找会【采购/进口我方产品】的海外买家（EPC、经销商/进口商）。\n` +
    `【硬性要求·禁止编造】所有信息必须来自你真实打开的网页或可靠公开来源；任何拿不到的字段一律留空；绝不编造邮箱/电话/WhatsApp/联系人/网址；电话与 WhatsApp 必须是页面上真实出现的号码（严禁 555、123456 之类示例号）；若官网打不开或无法确认该公司真实存在，matchScore 填 "C" 并在 notes 注明"未能验证"。\n` +
    `返回 JSON，文本值一律用【电气/输配电行业专业中文】：\n` +
    `- city 城市（中文译名）；companySize 公司规模（中文，拿不到留空）\n` +
    `- contactName 联系人姓名（保留原文人名，不翻译；无则空）；contactTitle 职务（中文：总经理/采购总监/项目经理等；无则空）\n` +
    `- email 邮箱（页面真实邮箱；无则空）；whatsapp（页面真实号码；无则空）\n` +
    `- equipmentType 主采设备类型：用简写标签、顿号分隔，只能从 {主变、配变、成套设备、新能源箱变、其他} 里选，按其业务判断会采购哪几类\n` +
    `- marketCoverage 市场覆盖地区（中文）；industryStanding 行业地位（中文，软指标可标"推测"）\n` +
    `- customerType 用中文填：EPC / 经销商 / 进口商 / 本地制造商-竞品 / 其他。若是本地变压器/输配电设备制造厂（与我方同类竞品），填"本地制造商/竞品"且 matchScore="C"。\n` +
    `- matchScore：A=明确采购/经销变压器或输配电设备、规模可观、有可用联系方式；B=相关但信息不全或仅通用邮箱；C=边缘相关/竞品/未验证。\n` +
    `country 填「${cand.country}」，companyName 原样，sourceUrl 用 ${cand.sourceUrl}。`,
    { label: `提取:${cand.companyName}`, phase: '抓取提取打分', schema: LEAD_ZH_SCHEMA, agentType: 'Explore', model: 'sonnet' }
  ).then(r => r ? { ...r, website: cand.website, followUpStatus: '未跟进', followUpCount: '0' } : null)
)
const finalLeads = leads.filter(Boolean)
const stats = {
  countries, types: customerTypes, found: finalLeads.length,
  withContact: finalLeads.filter(l => l.email || l.whatsapp).length,
  A: finalLeads.filter(l => l.matchScore === 'A').length,
  B: finalLeads.filter(l => l.matchScore === 'B').length,
  C: finalLeads.filter(l => l.matchScore === 'C').length,
}
log(`完成 ${stats.found} 家，含联系方式 ${stats.withContact}，A/B/C=${stats.A}/${stats.B}/${stats.C}`)
return { leads: finalLeads, stats }
