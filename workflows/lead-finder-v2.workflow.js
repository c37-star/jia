export const meta = {
  name: 'lead-finder-v2',
  description: '免费公开源批量获取海外真实客户，直接输出电气专业中文+简写标签，含禁止编造护栏',
  phases: [
    { title: '搜索规划' },
    { title: '并行发现' },
    { title: '快速联系方式查询' },
    { title: '抓取提取打分' },
  ],
}

// ---------- 配置 ----------
const REGION_LANG = {
  // Central Asia
  '哈萨克斯坦': ['en', 'ru'], '乌兹别克斯坦': ['en', 'ru'], '土库曼斯坦': ['en', 'ru'],
  '吉尔吉斯斯坦': ['en', 'ru'], '塔吉克斯坦': ['en', 'ru'],
  // Africa - English
  '尼日利亚': ['en'], '南非': ['en'], '肯尼亚': ['en'], '加纳': ['en'],
  '坦桑尼亚': ['en'], '埃塞俄比亚': ['en'], '赞比亚': ['en'], '津巴布韦': ['en'],
  '喀麦隆': ['en', 'fr'], '刚果民主共和国': ['fr', 'en'],
  // Africa - Portuguese/Arabic/French
  '安哥拉': ['pt', 'en'], '莫桑比克': ['pt', 'en'],
  '埃及': ['ar', 'en'], '利比亚': ['ar', 'en'], '阿尔及利亚': ['fr', 'ar', 'en'],
  '摩洛哥': ['fr', 'en'], '科特迪瓦': ['fr', 'en'], '塞内加尔': ['fr', 'en'],
  // Middle East - Arabic
  '沙特阿拉伯': ['ar', 'en'], '阿联酋': ['ar', 'en'], '伊拉克': ['ar', 'en'],
  '卡塔尔': ['ar', 'en'], '科威特': ['ar', 'en'], '约旦': ['ar', 'en'],
  '阿曼': ['ar', 'en'], '巴林': ['ar', 'en'],
  // South/Southeast Asia - English default
  '印度': ['en'], '孟加拉国': ['en'], '巴基斯坦': ['en'], '斯里兰卡': ['en'],
  '越南': ['en'], '印度尼西亚': ['en'], '泰国': ['en'], '马来西亚': ['en'],
  '菲律宾': ['en'], '缅甸': ['en'], '柬埔寨': ['en'],
  // Latin America - Spanish / Portuguese
  '巴西': ['pt', 'en'], '墨西哥': ['es', 'en'], '哥伦比亚': ['es', 'en'],
  '智利': ['es', 'en'], '秘鲁': ['es', 'en'], '阿根廷': ['es', 'en'],
  '厄瓜多尔': ['es', 'en'], '玻利维亚': ['es', 'en'], '巴拿马': ['es', 'en'],
  // Eastern Europe / Turkey
  '土耳其': ['en'], '波兰': ['en'], '罗马尼亚': ['en'],
  '乌克兰': ['en'], '格鲁吉亚': ['en'], '阿塞拜疆': ['en'], '亚美尼亚': ['en'],
}
const DEFAULT_LANG = ['en']

const COUNTRY_NAME = {
  // Central Asia
  '哈萨克斯坦': { en: 'Kazakhstan', ru: 'Казахстан' },
  '乌兹别克斯坦': { en: 'Uzbekistan', ru: 'Узбекистан' },
  '土库曼斯坦': { en: 'Turkmenistan', ru: 'Туркменистан' },
  '吉尔吉斯斯坦': { en: 'Kyrgyzstan', ru: 'Кыргызстан' },
  '塔吉克斯坦': { en: 'Tajikistan', ru: 'Таджикистан' },
  // Africa
  '尼日利亚': { en: 'Nigeria' }, '南非': { en: 'South Africa' },
  '肯尼亚': { en: 'Kenya' }, '加纳': { en: 'Ghana' },
  '坦桑尼亚': { en: 'Tanzania' }, '埃塞俄比亚': { en: 'Ethiopia' },
  '赞比亚': { en: 'Zambia' }, '津巴布韦': { en: 'Zimbabwe' },
  '喀麦隆': { en: 'Cameroon', fr: 'Cameroun' },
  '刚果民主共和国': { en: 'Democratic Republic of Congo', fr: 'Congo RDC' },
  '安哥拉': { en: 'Angola', pt: 'Angola' },
  '莫桑比克': { en: 'Mozambique', pt: 'Mozambique' },
  '埃及': { en: 'Egypt', ar: 'مصر' },
  '利比亚': { en: 'Libya', ar: 'ليبيا' },
  '阿尔及利亚': { en: 'Algeria', fr: 'Algérie', ar: 'الجزائر' },
  '摩洛哥': { en: 'Morocco', fr: 'Maroc' },
  '科特迪瓦': { en: "Cote d'Ivoire", fr: "Côte d'Ivoire" },
  '塞内加尔': { en: 'Senegal', fr: 'Sénégal' },
  // Middle East
  '沙特阿拉伯': { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
  '阿联酋': { en: 'UAE', ar: 'الإمارات' },
  '伊拉克': { en: 'Iraq', ar: 'العراق' },
  '卡塔尔': { en: 'Qatar', ar: 'قطر' },
  '科威特': { en: 'Kuwait', ar: 'الكويت' },
  '约旦': { en: 'Jordan', ar: 'الأردن' },
  '阿曼': { en: 'Oman', ar: 'عمان' },
  '巴林': { en: 'Bahrain', ar: 'البحرين' },
  // South/Southeast Asia
  '印度': { en: 'India' }, '孟加拉国': { en: 'Bangladesh' },
  '巴基斯坦': { en: 'Pakistan' }, '斯里兰卡': { en: 'Sri Lanka' },
  '越南': { en: 'Vietnam' }, '印度尼西亚': { en: 'Indonesia' },
  '泰国': { en: 'Thailand' }, '马来西亚': { en: 'Malaysia' },
  '菲律宾': { en: 'Philippines' }, '缅甸': { en: 'Myanmar' }, '柬埔寨': { en: 'Cambodia' },
  // Latin America
  '巴西': { en: 'Brazil', pt: 'Brasil' },
  '墨西哥': { en: 'Mexico', es: 'México' },
  '哥伦比亚': { en: 'Colombia', es: 'Colombia' },
  '智利': { en: 'Chile', es: 'Chile' },
  '秘鲁': { en: 'Peru', es: 'Perú' },
  '阿根廷': { en: 'Argentina', es: 'Argentina' },
  '厄瓜多尔': { en: 'Ecuador', es: 'Ecuador' },
  '玻利维亚': { en: 'Bolivia', es: 'Bolivia' },
  '巴拿马': { en: 'Panama', es: 'Panamá' },
  // Eastern Europe / Turkey
  '土耳其': { en: 'Turkey' }, '波兰': { en: 'Poland' }, '罗马尼亚': { en: 'Romania' },
  '乌克兰': { en: 'Ukraine' }, '格鲁吉亚': { en: 'Georgia' },
  '阿塞拜疆': { en: 'Azerbaijan' }, '亚美尼亚': { en: 'Armenia' },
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
  es: { core: 'transformador equipo eléctrico distribución de energía', 'EPC': 'contratista EPC subestación eléctrica', '经销商': 'distribuidor importador proveedor' },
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

// ---------- V2 优化：联系方式质量升级 ----------

// 快速联系方式查询返回结构（阶段③）
// contacts 数组：每个联系人单独一条，name/title/email/whatsapp 一一对应
const CONTACT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    companyName: { type: 'string' },
    contacts: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false,
        properties: {
          name:     { type: 'string' },
          title:    { type: 'string' },
          email:    { type: 'string' },
          whatsapp: { type: 'string' },
        },
        required: ['name'],
      },
    },
    notes: { type: 'string' },
  },
  required: ['companyName'],
}

const LEAD_SCHEMA_V2 = {
  type: 'object', additionalProperties: false,
  properties: {
    companyName: { type: 'string' }, customerType: { type: 'string' }, matchScore: { type: 'string', enum: ['A', 'B', 'C'] },
    country: { type: 'string' }, city: { type: 'string' }, companySize: { type: 'string' },
    contactsCard: { type: 'string' },
    email: { type: 'string' }, whatsapp: { type: 'string' },
    mainProducts: { type: 'string' },
    equipmentLabel: { type: 'string' },
    marketCoverage: { type: 'string' }, industryStanding: { type: 'string' },
    sourceUrl: { type: 'string' }, notes: { type: 'string' },
    followUpStatus: { type: 'string' },
    followUpCount: { type: 'string' },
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

phase('快速联系方式查询')
const contactsPerCandidate = await pipeline(cands,
  (cand) => agent(
    `你是外贸线索联系方式采集员。目标：为【${cand.country}】的【${cand.companyName}】快速找到最优质的联系方式（优先级：WhatsApp > 决策人邮箱 > 部门邮箱 > 通用邮箱）。\n` +
    `【硬性要求·禁止编造】所有号码/邮箱必须来自你真实打开的页面，绝不编造；拿不到就留空；电话/WhatsApp 绝不要填示例号码（555、123456 之类）或猜测。\n` +
    `方法：\n` +
    `1. 官网 Contact 页：找决策人名单（CEO/Owner/GM/采购总监）和他们的邮箱、电话、WhatsApp。\n` +
    `2. LinkedIn：搜该公司名，找管理层的个人资料和邮箱（如 firstname@company.com）。\n` +
    `3. 谷歌搜：【公司名 CEO email】、【公司名 whatsapp】、【公司名 contact】等。\n` +
    `4. B2B 平台（Alibaba、GlobalTrade 等）：看企业档案里是否有主联系人信息。\n` +
    `返回 JSON。contacts 数组：每个联系人单独一条，字段：name（姓名）、title（职务，中文）、email（该人邮箱，无则留空）、whatsapp（该人 WhatsApp，无则留空）。通用邮箱（info@/contact@）若无法对应具体联系人，单独列一条 name="通用" title="" email=... whatsapp=""。notes 备注任何说明。`,
    { label: `联系:${cand.companyName}`, phase: '快速联系方式查询', schema: CONTACT_SCHEMA, agentType: 'Explore', model: 'sonnet' }
  )
)

log(`联系方式查询完成：${contactsPerCandidate.length} 家`)

phase('抓取提取打分')
const leads = await pipeline(
  cands,
  // 对应 contactsPerCandidate 中的同索引项
  (cand, idx) => {
    const contactInfo = contactsPerCandidate[idx] || {}
    const ciContacts = Array.isArray(contactInfo.contacts) ? contactInfo.contacts : []
    const ciWhatsapp = (ciContacts.find(c => c.whatsapp) || {}).whatsapp || '(无)'
    const ciDecisionEmail = (ciContacts.find(c => c.email && !c.name.includes('通用')) || {}).email || '(无)'
    return agent(
      `你是外贸背景信息采集员。公司名【${cand.companyName}】，官网 ${cand.website}。国家 ${cand.country}。\n` +
      `【背景】我们已经有了这家公司的最优联系方式（WhatsApp/决策人邮箱等），现在只需补充基础背景信息。\n` +
      `【任务】打开官网的 About / 产品 / 案例 页面（不需要全页面），提取：\n` +
      `- city（中文城市名）\n` +
      `- companySize（规模：大/中/小，或员工数；拿不到留空）\n` +
      `- contactsCard（留空，联系方式由前一步专门采集，此处不填）\n` +
      `- mainProducts（主营产品；从官网 Products/Services 页提取，用中文或英文越具体越好；【务必填充】无法从页面获取时从 About/Projects 页推断填充，不能留空）\n` +
      `- equipmentLabel（【重点·必填】设备采购标签，规则：① 普通变压器类（主变/配变/箱变）→ 只写电压等级，如"220kV"、"110kV"、"10kV"、"10kV/35kV"（多电压用/分隔）；② 特殊产品 → 写具体产品名，如"新能源箱变"、"光伏箱变"、"储能舱"、"美变"、"预制舱"；③ 既有普通变压器又有特殊产品 → 用/分隔，如"110kV/新能源箱变"；④ 实在无法判断填"其他"，绝不留空；电压等级只从项目案例/产品列表中提取，无则按业务场景推断常见等级）\n` +
      `- marketCoverage（市场覆盖地区；中文；【务必填充】无法从页面获取时从 About 页推断填充，不能留空）\n` +
      `- industryStanding（行业地位；中文；可标"推测"；无则留空）\n` +
      `- customerType（更新为中文：EPC / 经销商 / 进口商 / 本地制造商-竞品 / 其他；若是本地变压器制造厂填"本地制造商/竞品"）\n` +
      `- matchScore（初步评分：A=明确采购/经销变压器、规模可观、有可用联系方式；B=相关但信息不全或仅通用邮箱；C=边缘相关/竞品/未验证）\n` +
      `【禁止编造】contactName 和 contactTitle 必须分开填充，不要合并成一个字符串；mainProducts 和 marketCoverage 拿不到就从 About/Projects 页推断填充，不能留空；其他字段拿不到一律留空。如果官网打不开或无法确认存在，matchScore="C" 并在 notes 注明"未能验证"。\n` +
      `已有的联系方式（来自前一步查询，可复用到返回 JSON 里）：WhatsApp=${ciWhatsapp}, 决策人邮箱=${ciDecisionEmail}。\n` +
      `返回 JSON：companyName、customerType、country、city、companySize、contactName、contactTitle、mainProducts、equipmentVoltageLevel、equipmentType（仅 equipmentVoltageLevel 为空时）、marketCoverage、industryStanding、matchScore、sourceUrl=${cand.sourceUrl}、notes。`,
      { label: `基础:${cand.companyName}`, phase: '抓取提取打分', schema: LEAD_SCHEMA_V2, agentType: 'Explore', model: 'sonnet' }
    )
  },
  // 验证 + 打分 + 补充联系方式信息
  (rec, cand, idx) => {
    if (!rec) return null
    const contactInfo = contactsPerCandidate[idx] || {}
    // 把 contacts 数组拼成一一对应的卡片格式（每行：姓名 | 职务 | 邮箱 | WhatsApp）
    const contacts = Array.isArray(contactInfo.contacts) ? contactInfo.contacts : []
    rec.contactsCard = contacts.length
      ? contacts.map(c => `${c.name || '-'} | ${c.title || '-'} | ${c.email || '-'} | ${c.whatsapp || '-'}`).join('\n')
      : ''
    // 最优邮箱和 WhatsApp（用于快速筛选：取第一个有值的）
    rec.email = (contacts.find(c => c.email && !c.name.includes('通用')) || contacts.find(c => c.email) || {}).email || ''
    rec.whatsapp = (contacts.find(c => c.whatsapp) || {}).whatsapp || ''
    rec.website = cand.website
    rec.followUpStatus = '未跟进'
    rec.followUpCount = '0'

    return agent(
      `【验证与打分】目标公司（JSON）：${JSON.stringify(rec)}\n` +
      `任务：① 判断它是否真的是与变压器/输配电/电气设备相关的 ${rec.customerType}（不相关则 matchScore="C"）。\n` +
      `② 按标准给 matchScore：A=明确采购/经销变压器、规模可观、有可用联系方式；B=相关但信息不全或仅通用邮箱；C=边缘相关/竞品/未验证。\n` +
      `③ matchScore 为 C 时可在 notes 备注原因（如"本地竞品"、"无联系方式"等）。\n` +
      `原样返回完整 JSON（仅可修改 matchScore、notes；其余字段不改不编造）。`,
      { label: `打分:${cand.companyName}`, phase: '抓取提取打分', schema: LEAD_SCHEMA_V2, agentType: 'Explore' }
    )
  }
)

const finalLeads = leads.filter(Boolean)
const stats = {
  countries: args.countries, types: customerTypes, found: finalLeads.length,
  withWhatsapp: finalLeads.filter(l => l.whatsapp && l.whatsapp.trim()).length,
  withEmail: finalLeads.filter(l => l.email && l.email.trim()).length,
  withEquipmentLabel: finalLeads.filter(l => l.equipmentLabel && l.equipmentLabel.trim() && l.equipmentLabel !== '其他').length,
  A: finalLeads.filter(l => l.matchScore === 'A').length,
  B: finalLeads.filter(l => l.matchScore === 'B').length,
  C: finalLeads.filter(l => l.matchScore === 'C').length,
}
log(`完成：${stats.found} 家，WhatsApp=${stats.withWhatsapp}，有邮箱=${stats.withEmail}，精准设备标签=${stats.withEquipmentLabel}，A/B/C=${stats.A}/${stats.B}/${stats.C}`)
return { leads: finalLeads, stats }
