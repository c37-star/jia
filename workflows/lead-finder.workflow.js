export const meta = {
  name: 'lead-finder',
  description: '免费公开源批量获取海外 EPC/经销商潜在客户，输出结构化清单（优化版：低 token + 高质联系方式 + 精准设备等级）',
  phases: [
    { title: '搜索规划' },
    { title: '并行发现' },
    { title: '快速联系方式查询' },
    { title: '采购数据查找' },
    { title: '基础信息补充' },
    { title: '验证打分' },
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

// 国家名按搜索语言本地化（查询词用，CSV 里仍用中文国名）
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
  'EPC': '电力/输配电/新能源领域的 EPC 工程总包商、项目承包商',
  '经销商': '电气设备经销商、进口商、批发商、贸易商',
}

// 各语言的搜索关键词模板（变压器/电气设备 + 客户类型）
const KW = {
  en: { core: 'transformer electrical equipment power distribution',
        'EPC': 'EPC contractor power substation', '经销商': 'distributor importer supplier' },
  ru: { core: 'трансформатор электрооборудование',
        'EPC': 'EPC подрядчик подстанция', '经销商': 'дистрибьютор поставщик импортер' },
  fr: { core: 'transformateur équipement électrique',
        'EPC': 'EPC entrepreneur poste électrique', '经销商': 'distributeur importateur fournisseur' },
  pt: { core: 'transformador equipamento elétrico',
        'EPC': 'EPC empreiteiro subestação', '经销商': 'distribuidor importador fornecedor' },
  ar: { core: 'محول كهربائي معدات كهربائية',
        'EPC': 'مقاول EPC محطة فرعية', '经销商': 'موزع مستورد مورد' },
}

function langsFor(country) { return REGION_LANG[country] || DEFAULT_LANG }

function buildQueries(country, customerType) {
  const out = []
  for (const lang of langsFor(country)) {
    const k = KW[lang] || KW.en
    const c = nameFor(country, lang)
    out.push(`${c} ${k.core} ${k[customerType]}`)
    out.push(`${c} ${k[customerType]} ${k.core} company list`)
  }
  return out
}

function buildTasks(a) {
  const tasks = []
  for (const country of a.countries) {
    for (const customerType of a.customerTypes) {
      tasks.push({ country, customerType, langs: langsFor(country), queries: buildQueries(country, customerType) })
    }
  }
  return tasks
}

// ---------- 去重工具 ----------
function domainOf(url) {
  if (!url) return ''
  const m = String(url).toLowerCase().match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/)
  return m ? m[1] : ''
}
function normName(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9Ѐ-ӿ؀-ۿ]/g, '') }
function dedupeKey(x) { return domainOf(x.website) || normName(x.companyName) }
function dedupe(list) {
  const seen = new Set(), out = []
  for (const x of list) { const k = dedupeKey(x); if (k && !seen.has(k)) { seen.add(k); out.push(x) } }
  return out
}

// ---------- Schema ----------
const CANDIDATE_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    candidates: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false,
        properties: {
          companyName: { type: 'string' },
          city: { type: 'string' },
          website: { type: 'string' },
          sourceUrl: { type: 'string' },
        },
        required: ['companyName', 'website', 'sourceUrl'],
      },
    },
  },
  required: ['candidates'],
}

const LEAD_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    companyName: { type: 'string' }, customerType: { type: 'string' },
    country: { type: 'string' }, city: { type: 'string' }, website: { type: 'string' },
    whatsapp: { type: 'string' },
    decisionMakerContact: { type: 'string' },
    email: { type: 'string' }, emailType: { type: 'string', enum: ['personal', 'department', 'generic'] },
    contactPersonAndTitle: { type: 'string' }, mainProducts: { type: 'string' },
    equipmentVoltageLevel: { type: 'string' },
    equipmentTypeGuess: { type: 'string' },
    companySize: { type: 'string' },
    foundedYear: { type: 'string' }, marketCoverage: { type: 'string' },
    industryStanding: { type: 'string' },
    matchScore: { type: 'string', enum: ['A', 'B', 'C'] }, matchReason: { type: 'string' },
    sourceUrl: { type: 'string' },
    followUpStatus: { type: 'string', enum: ['未跟进', '已跟进', '已回复', '进行中', '待定', '无效', '已成交', '暂停'] },
    followUpCount: { type: 'number' },
    lastFollowUpDate: { type: 'string' },
    followUpHistory: { type: 'string' },
    notes: { type: 'string' },
  },
  required: ['companyName', 'customerType', 'country', 'website', 'matchScore', 'matchReason', 'sourceUrl'],
}

// ---------- 主流程 ----------
phase('搜索规划')
let A = {}
try {
  if (typeof args === 'string') A = JSON.parse(args)
  else if (args && typeof args === 'object') A = args
} catch (e) { A = {} }

const countries = Array.isArray(A.countries) ? A.countries : []
const customerTypes = Array.isArray(A.customerTypes) ? A.customerTypes : []
const perCountryPerType = A.perCountryPerType || 10

if (!countries.length || !customerTypes.length) {
  return { error: 'args.countries 或 args.customerTypes 为空', receivedArgs: (typeof args !== 'undefined' ? args : null) }
}

const tasks = buildTasks({ countries, customerTypes })
log(`规划出 ${tasks.length} 个搜索任务（${countries.length} 国 × ${customerTypes.length} 类）`)

if (A.dryRun) {
  return { tasks }
}

phase('并行发现')
const perTask = await parallel(tasks.map(t => () =>
  agent(
    `你是外贸线索调研员。请用 ${t.langs.join('、')} 语言在公开网络（搜索引擎、谷歌地图商户、B2B 平台、行业目录）查找【${t.country}】的【${CUSTOMER_TYPE_DESC[t.customerType]}】。\n` +
    `只要真实存在、且与变压器/输配电/电气设备相关的公司。目标约 ${perCountryPerType} 家。\n` +
    `可参考这些查询词：${t.queries.join(' | ')}\n` +
    `必须真正调用联网搜索与网页读取；不要编造。每家给：公司名、城市、官网URL、信息来源URL。返回 JSON。`,
    { label: `发现:${t.country}/${t.customerType}`, phase: '并行发现', schema: CANDIDATE_SCHEMA, agentType: 'Explore' }
  ).then(r => (r?.candidates || []).map(c => ({ ...c, country: t.country, customerType: t.customerType })))
)).then(arrs => arrs.filter(Boolean).flat())

log(`发现候选 ${perTask.length} 家（去重前）`)

const dedupedCandidates = dedupe(perTask)
log(`去重后候选 ${dedupedCandidates.length} 家`)

const leads = await pipeline(
  dedupedCandidates,
  // 阶段③ 快速联系方式查询（优化 token，优先查高质量联系方式）
  (cand) => agent(
    `快速查询公司【${cand.companyName}】（${cand.country}）的优先级联系方式。官网：${cand.website}\n` +
    `优先级顺序：\n` +
    `1. WhatsApp 号码（最优先）→ whatsapp 字段\n` +
    `2. 决策人个人邮箱（CEO/Owner/General Manager 私邮）→ decisionMakerContact 字段，格式："名字 - 邮箱"\n` +
    `3. 部门邮箱（sales@、trade@、business@ 等非 info/support）→ email 字段，emailType="department"\n` +
    `4. 通用邮箱（info@、support@）→ email 字段，emailType="generic"\n\n` +
    `【查询方法】\n` +
    `• 先查官网的 Contact/Team 页面找决策人和邮箱\n` +
    `• LinkedIn 搜公司名找到管理层个人资料及邮箱\n` +
    `• 谷歌搜「company name CEO email」或「whatsapp」\n` +
    `• 不要读整个官网页面，只看 Contact、Team、About 这些关键页面的标题和关键信息\n\n` +
    `返回 JSON：{ whatsapp, decisionMakerContact, email, emailType, contactPersonAndTitle }。拿不到留空字符串。`,
    { label: `联系:${cand.companyName}`, phase: '快速联系方式查询', schema: {
      type: 'object', additionalProperties: false,
      properties: {
        whatsapp: { type: 'string' }, decisionMakerContact: { type: 'string' },
        email: { type: 'string' }, emailType: { type: 'string', enum: ['personal', 'department', 'generic'] },
        contactPersonAndTitle: { type: 'string' },
      },
    }, agentType: 'Explore' }
  ).then(r => r ? { ...cand, ...r, website: cand.website, sourceUrl: cand.sourceUrl } : null),
  // 阶段④ 采购数据查找（精准获取变压器等级，而不是推断）
  (rec) => rec ? agent(
    `查询【${rec.companyName}】（${rec.country}）的实际变压器采购/销售数据。官网：${rec.website}\n` +
    `【目标】找到他们：\n` +
    `• 采购过/销售过的具体变压器型号、电压等级（如 110kV、35kV、10kV 等）\n` +
    `• 往期项目案例（新闻稿、项目描述、招标信息）中的设备参数\n` +
    `• 产品列表中的规格数据\n\n` +
    `【查询方法】\n` +
    `• 优先查官网的"Products"、"Projects"、"Case Studies"页面\n` +
    `• 谷歌搜「${rec.companyName} transformer voltage level」或「${rec.companyName} 变压器等级」\n` +
    `• 只提取能找到的具体数据，拿不到就留空\n\n` +
    `返回 JSON：{ equipmentVoltageLevel, mainProducts, companySize, foundedYear, marketCoverage, industryStanding, notes }。\n` +
    `equipmentVoltageLevel 格式如"110kV, 35kV, 10kV"或"high voltage"；拿不到留空。\n` +
    `notes 中注明哪些是查到的、哪些是拿不到的。`,
    { label: `采购:${rec.companyName}`, phase: '采购数据查找', schema: {
      type: 'object', additionalProperties: false,
      properties: {
        equipmentVoltageLevel: { type: 'string' }, mainProducts: { type: 'string' },
        companySize: { type: 'string' }, foundedYear: { type: 'string' },
        marketCoverage: { type: 'string' }, industryStanding: { type: 'string' },
        notes: { type: 'string' },
      },
    }, agentType: 'Explore' }
  ).then(r => r ? { ...rec, ...r } : rec),
  // 阶段⑤ 基础信息补充（equipmentTypeGuess 仅作为 fallback 推断）
  (rec) => rec ? agent(
    `对【${rec.companyName}】补充基础信息。现有数据：${JSON.stringify({
      equipmentVoltageLevel: rec.equipmentVoltageLevel,
      customerType: rec.customerType,
      mainProducts: rec.mainProducts,
      marketCoverage: rec.marketCoverage,
    })}\n\n` +
    `任务：基于上述数据推断 equipmentTypeGuess（仅在无法获取 equipmentVoltageLevel 时使用）。\n` +
    `规则：\n` +
    `• 若已有 equipmentVoltageLevel（如"110kV"）→ equipmentTypeGuess 直接从数据推断或留空\n` +
    `• 若无具体等级数据，根据以下推断：\n` +
    `  - EPC 工程商或覆盖大区域 → 可能是主变（110kV 及以上）\n` +
    `  - 地方经销商或城市配电商 → 可能是配变（10kV、0.4kV）\n` +
    `  - 无法判断 → 填"其他"\n` +
    `• 在 notes 中加注"⚠️ equipmentTypeGuess 是推断值，无具体采购数据"。\n\n` +
    `返回 JSON：{ equipmentTypeGuess, notes }（仅修改这两个字段）。`,
    { label: `补充:${rec.companyName}`, phase: '基础信息补充', schema: {
      type: 'object', additionalProperties: false,
      properties: { equipmentTypeGuess: { type: 'string' }, notes: { type: 'string' } },
    }, agentType: 'Explore' }
  ).then(r => r ? { ...rec, equipmentTypeGuess: r.equipmentTypeGuess, notes: `${rec.notes || ''}\n${r.notes || ''}`.trim() } : rec),
  // 阶段⑥ 验证 + 打分 + 初始化跟进字段
  (rec) => rec ? agent(
    `这是一条潜在客户记录（JSON）：${JSON.stringify(rec)}\n` +
    `背景：我方是中国变压器/输配电设备出口商（科润智控），要找的是会【采购/进口/经销我方产品】的海外买家（EPC 工程商、经销商/进口商/贸易商）。\n` +
    `任务：\n` +
    `① 相关性：若与变压器/输配电/电气设备无关 → matchScore="C"，matchReason 注明"相关性低"。\n` +
    `② 竞品识别：若这家本身是变压器/输配电设备的【本地制造商/生产厂】（与我方同类、属潜在竞争对手）而非买家 → matchScore="C"，matchReason 注明"疑似本地制造商/竞品"。\n` +
    `③ 否则按标准打分：\n` +
    `   A = 明确采购/经销变压器或输配电设备、有具体采购电压等级数据、规模可观且有 WhatsApp 或决策人邮箱\n` +
    `   B = 相关但缺具体等级数据、或仅有部门邮箱、或信息不全\n` +
    `   C = 边缘相关、或无有效联系方式\n` +
    `④ 用一句话写 matchReason。\n` +
    `⑤ 初始化跟进字段：followUpStatus="未跟进"、followUpCount=0、lastFollowUpDate=""、followUpHistory=""。\n` +
    `原样返回完整 JSON（可修改 matchScore、matchReason、notes、followUpStatus、followUpCount、lastFollowUpDate、followUpHistory），其余字段不要改动也不要编造。`,
    { label: `打分:${rec.companyName}`, phase: '验证打分', schema: LEAD_SCHEMA, agentType: 'Explore' }
  ).then(r => r ? { ...r, followUpStatus: r.followUpStatus || '未跟进', followUpCount: 0, lastFollowUpDate: '', followUpHistory: '' } : null) : null
)

const finalLeads = leads.filter(Boolean)
const stats = {
  countries: countries, types: customerTypes,
  found: finalLeads.length,
  withWhatsapp: finalLeads.filter(l => l.whatsapp).length,
  withDecisionMaker: finalLeads.filter(l => l.decisionMakerContact).length,
  withDepartmentEmail: finalLeads.filter(l => l.email && l.emailType === 'department').length,
  withGenericEmail: finalLeads.filter(l => l.email && l.emailType === 'generic').length,
  withPreciseVoltage: finalLeads.filter(l => l.equipmentVoltageLevel && !l.notes?.includes('⚠️')).length,
  A: finalLeads.filter(l => l.matchScore === 'A').length,
  B: finalLeads.filter(l => l.matchScore === 'B').length,
  C: finalLeads.filter(l => l.matchScore === 'C').length,
}
log(`完成：${stats.found} 家；WhatsApp=${stats.withWhatsapp}，决策人邮箱=${stats.withDecisionMaker}，部门邮箱=${stats.withDepartmentEmail}，通用邮箱=${stats.withGenericEmail}；精准等级=${stats.withPreciseVoltage}；A/B/C=${stats.A}/${stats.B}/${stats.C}`)
return { leads: finalLeads, stats }
