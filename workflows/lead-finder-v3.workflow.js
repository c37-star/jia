export const meta = {
  name: 'lead-finder-v3',
  description: 'V3：快速筛查（全量）→ 深度采集（仅有效公司）→ 验证打分（A/B级附联系方式）',
  phases: [
    { title: '搜索规划' },
    { title: '并行发现' },
    { title: '快速筛查' },
    { title: '深度采集' },
    { title: '验证打分' },
  ],
}

// ======================================================================
// 国家/语言配置
// 注意：未在此列表中的国家也可以传入，默认使用英文搜索。
// 此处配置的是非英语区或双语区——配置后搜索质量更高。
// ======================================================================
const REGION_LANG = {
  // 北美
  '美国': ['en'], '加拿大': ['en', 'fr'],
  // 东亚
  '日本': ['en'], '韩国': ['en'], '台湾': ['en'],
  '俄罗斯': ['en', 'ru'], '朝鲜': ['en'],
  // 中亚（俄语）
  '哈萨克斯坦': ['en', 'ru'], '乌兹别克斯坦': ['en', 'ru'], '土库曼斯坦': ['en', 'ru'],
  '吉尔吉斯斯坦': ['en', 'ru'], '塔吉克斯坦': ['en', 'ru'],
  // 高加索（含俄语）
  '格鲁吉亚': ['en', 'ru'], '亚美尼亚': ['en', 'ru'], '阿塞拜疆': ['en', 'ru'],
  // 东欧（俄语区）
  '乌克兰': ['en', 'ru'], '白俄罗斯': ['en', 'ru'], '摩尔多瓦': ['en', 'ru'],
  // 东欧（其他，英语为主）
  '波兰': ['en'], '罗马尼亚': ['en'], '土耳其': ['en'],
  '塞尔维亚': ['en'], '克罗地亚': ['en'], '斯洛文尼亚': ['en'],
  '保加利亚': ['en'], '北马其顿': ['en'], '波黑': ['en'],
  '阿尔巴尼亚': ['en'], '科索沃': ['en'], '黑山': ['en'],
  '斯洛伐克': ['en'], '捷克': ['en'], '匈牙利': ['en'],
  '立陶宛': ['en'], '拉脱维亚': ['en'], '爱沙尼亚': ['en'],
  // 西欧
  '德国': ['de', 'en'], '法国': ['fr', 'en'], '意大利': ['it', 'en'],
  '西班牙': ['es', 'en'], '葡萄牙': ['pt', 'en'],
  '荷兰': ['en'], '比利时': ['en', 'fr'], '瑞士': ['en', 'de'],
  '奥地利': ['de', 'en'], '希腊': ['en'],
  '瑞典': ['en'], '挪威': ['en'], '丹麦': ['en'], '芬兰': ['en'],
  '英国': ['en'], '爱尔兰': ['en'],
  '卢森堡': ['en', 'fr', 'de'], '马耳他': ['en'], '塞浦路斯': ['en'],
  '冰岛': ['en'], '列支敦士登': ['de', 'en'], '摩纳哥': ['fr', 'en'],
  '圣马力诺': ['it', 'en'], '安道尔': ['es', 'fr', 'en'],
  // 中东（阿拉伯语）
  '沙特阿拉伯': ['ar', 'en'], '阿联酋': ['ar', 'en'], '伊拉克': ['ar', 'en'],
  '卡塔尔': ['ar', 'en'], '科威特': ['ar', 'en'], '约旦': ['ar', 'en'],
  '阿曼': ['ar', 'en'], '巴林': ['ar', 'en'],
  '也门': ['ar', 'en'], '叙利亚': ['ar', 'en'], '黎巴嫩': ['ar', 'en'],
  '以色列': ['en'], '巴勒斯坦': ['ar', 'en'], '伊朗': ['en'],
  // 非洲（英语区）
  '尼日利亚': ['en'], '南非': ['en'], '肯尼亚': ['en'], '加纳': ['en'],
  '坦桑尼亚': ['en'], '埃塞俄比亚': ['en'], '赞比亚': ['en'], '津巴布韦': ['en'],
  '乌干达': ['en'], '卢旺达': ['en', 'fr'], '马拉维': ['en'], '纳米比亚': ['en'],
  '博茨瓦纳': ['en'], '莱索托': ['en'], '斯威士兰': ['en'],
  '塞拉利昂': ['en'], '利比里亚': ['en'], '冈比亚': ['en'],
  '南苏丹': ['en'], '索马里': ['ar', 'en'], '厄立特里亚': ['en'],
  '毛里求斯': ['en', 'fr'], '塞舌尔': ['en', 'fr'],
  // 非洲（阿拉伯/法语区）
  '摩洛哥': ['fr', 'ar', 'en'], '阿尔及利亚': ['fr', 'ar', 'en'], '突尼斯': ['ar', 'fr', 'en'],
  '利比亚': ['ar', 'en'], '埃及': ['ar', 'en'], '苏丹': ['ar', 'en'],
  '毛里塔尼亚': ['ar', 'fr', 'en'],
  '吉布提': ['fr', 'ar', 'en'], '科摩罗': ['fr', 'ar', 'en'],
  '科特迪瓦': ['fr', 'en'], '塞内加尔': ['fr', 'en'], '喀麦隆': ['fr', 'en'],
  '马里': ['fr', 'en'], '布基纳法索': ['fr', 'en'], '尼日尔': ['fr', 'en'],
  '乍得': ['fr', 'ar', 'en'], '几内亚': ['fr', 'en'], '多哥': ['fr', 'en'],
  '贝宁': ['fr', 'en'], '加蓬': ['fr', 'en'], '刚果共和国': ['fr', 'en'],
  '刚果民主共和国': ['fr', 'en'], '中非共和国': ['fr', 'en'],
  '布隆迪': ['fr', 'en'], '马达加斯加': ['fr', 'en'],
  '赤道几内亚': ['es', 'en'],
  // 非洲（葡语区）
  '安哥拉': ['pt', 'en'], '莫桑比克': ['pt', 'en'], '佛得角': ['pt', 'en'],
  '几内亚比绍': ['pt', 'en'], '圣多美和普林西比': ['pt', 'en'],
  // 南亚/东南亚（英语为主）
  '印度': ['en'], '孟加拉国': ['en'], '巴基斯坦': ['en'], '斯里兰卡': ['en'],
  '尼泊尔': ['en'], '不丹': ['en'], '马尔代夫': ['en'], '阿富汗': ['en'],
  '越南': ['en'], '印度尼西亚': ['en'], '泰国': ['en'], '马来西亚': ['en'],
  '菲律宾': ['en'], '缅甸': ['en'], '柬埔寨': ['en'], '老挝': ['en'],
  '文莱': ['en'], '东帝汶': ['en', 'pt'], '蒙古': ['en'],
  '新加坡': ['en'], '巴布亚新几内亚': ['en'],
  // 大洋洲
  '澳大利亚': ['en'], '新西兰': ['en'], '斐济': ['en'],
  '所罗门群岛': ['en'], '瓦努阿图': ['en', 'fr'], '萨摩亚': ['en'],
  '汤加': ['en'], '密克罗尼西亚': ['en'], '马绍尔群岛': ['en'],
  '帕劳': ['en'], '基里巴斯': ['en'], '图瓦卢': ['en'], '瑙鲁': ['en'],
  // 拉美（西班牙语）
  '墨西哥': ['es', 'en'], '哥伦比亚': ['es', 'en'], '智利': ['es', 'en'],
  '秘鲁': ['es', 'en'], '阿根廷': ['es', 'en'], '厄瓜多尔': ['es', 'en'],
  '玻利维亚': ['es', 'en'], '巴拿马': ['es', 'en'], '委内瑞拉': ['es', 'en'],
  '巴拉圭': ['es', 'en'], '乌拉圭': ['es', 'en'], '危地马拉': ['es', 'en'],
  '洪都拉斯': ['es', 'en'], '萨尔瓦多': ['es', 'en'], '尼加拉瓜': ['es', 'en'],
  '哥斯达黎加': ['es', 'en'], '古巴': ['es', 'en'], '多米尼加': ['es', 'en'],
  // 拉美（葡语）
  '巴西': ['pt', 'en'],
  // 加勒比/中美洲（英语）
  '牙买加': ['en'], '特立尼达和多巴哥': ['en'], '圭亚那': ['en'],
  '苏里南': ['en'], '海地': ['fr', 'en'], '巴巴多斯': ['en'],
  '伯利兹': ['en'], '巴哈马': ['en'], '格林纳达': ['en'],
  '圣卢西亚': ['en'], '安提瓜和巴布达': ['en'],
  '圣文森特和格林纳丁斯': ['en'], '圣基茨和尼维斯': ['en'], '多米尼克': ['en'],
}
const DEFAULT_LANG = ['en']

const COUNTRY_NAME = {
  // 北美
  '美国': { en: 'United States' }, '加拿大': { en: 'Canada', fr: 'Canada' },
  // 东亚
  '日本': { en: 'Japan' }, '韩国': { en: 'South Korea' }, '台湾': { en: 'Taiwan' },
  '俄罗斯': { en: 'Russia', ru: 'Россия' }, '朝鲜': { en: 'North Korea' },
  // 中亚
  '哈萨克斯坦': { en: 'Kazakhstan', ru: 'Казахстан' },
  '乌兹别克斯坦': { en: 'Uzbekistan', ru: 'Узбекистан' },
  '土库曼斯坦': { en: 'Turkmenistan', ru: 'Туркменистан' },
  '吉尔吉斯斯坦': { en: 'Kyrgyzstan', ru: 'Кыргызстан' },
  '塔吉克斯坦': { en: 'Tajikistan', ru: 'Таджикистан' },
  '格鲁吉亚': { en: 'Georgia', ru: 'Грузия' },
  '亚美尼亚': { en: 'Armenia', ru: 'Армения' },
  '阿塞拜疆': { en: 'Azerbaijan', ru: 'Азербайджан' },
  '乌克兰': { en: 'Ukraine', ru: 'Украина' },
  '白俄罗斯': { en: 'Belarus', ru: 'Беларусь' },
  '摩尔多瓦': { en: 'Moldova', ru: 'Молдова' },
  // 东欧
  '波兰': { en: 'Poland' }, '罗马尼亚': { en: 'Romania' }, '土耳其': { en: 'Turkey' },
  '塞尔维亚': { en: 'Serbia' }, '克罗地亚': { en: 'Croatia' }, '斯洛文尼亚': { en: 'Slovenia' },
  '保加利亚': { en: 'Bulgaria' }, '北马其顿': { en: 'North Macedonia' }, '波黑': { en: 'Bosnia and Herzegovina' },
  '阿尔巴尼亚': { en: 'Albania' }, '科索沃': { en: 'Kosovo' }, '黑山': { en: 'Montenegro' },
  '斯洛伐克': { en: 'Slovakia' }, '捷克': { en: 'Czech Republic' }, '匈牙利': { en: 'Hungary' },
  '立陶宛': { en: 'Lithuania' }, '拉脱维亚': { en: 'Latvia' }, '爱沙尼亚': { en: 'Estonia' },
  // 西欧
  '德国': { en: 'Germany', de: 'Deutschland' },
  '法国': { en: 'France', fr: 'France' },
  '意大利': { en: 'Italy', it: 'Italia' },
  '西班牙': { en: 'Spain', es: 'España' },
  '葡萄牙': { en: 'Portugal', pt: 'Portugal' },
  '荷兰': { en: 'Netherlands' }, '比利时': { en: 'Belgium', fr: 'Belgique' },
  '瑞士': { en: 'Switzerland', de: 'Schweiz' }, '奥地利': { en: 'Austria', de: 'Österreich' },
  '希腊': { en: 'Greece' }, '英国': { en: 'United Kingdom' }, '爱尔兰': { en: 'Ireland' },
  '瑞典': { en: 'Sweden' }, '挪威': { en: 'Norway' }, '丹麦': { en: 'Denmark' }, '芬兰': { en: 'Finland' },
  '卢森堡': { en: 'Luxembourg', fr: 'Luxembourg', de: 'Luxemburg' },
  '马耳他': { en: 'Malta' }, '塞浦路斯': { en: 'Cyprus' }, '冰岛': { en: 'Iceland' },
  '列支敦士登': { en: 'Liechtenstein', de: 'Liechtenstein' },
  '摩纳哥': { en: 'Monaco', fr: 'Monaco' }, '圣马力诺': { en: 'San Marino', it: 'San Marino' },
  '安道尔': { en: 'Andorra', es: 'Andorra', fr: 'Andorre' },
  // 中东
  '沙特阿拉伯': { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
  '阿联酋': { en: 'UAE', ar: 'الإمارات' }, '伊拉克': { en: 'Iraq', ar: 'العراق' },
  '卡塔尔': { en: 'Qatar', ar: 'قطر' }, '科威特': { en: 'Kuwait', ar: 'الكويت' },
  '约旦': { en: 'Jordan', ar: 'الأردن' }, '阿曼': { en: 'Oman', ar: 'عمان' },
  '巴林': { en: 'Bahrain', ar: 'البحرين' }, '也门': { en: 'Yemen', ar: 'اليمن' },
  '叙利亚': { en: 'Syria', ar: 'سوريا' }, '黎巴嫩': { en: 'Lebanon', ar: 'لبنان' },
  '以色列': { en: 'Israel' }, '巴勒斯坦': { en: 'Palestine', ar: 'فلسطين' },
  '伊朗': { en: 'Iran' },
  // 非洲（英语）
  '尼日利亚': { en: 'Nigeria' }, '南非': { en: 'South Africa' }, '肯尼亚': { en: 'Kenya' },
  '加纳': { en: 'Ghana' }, '坦桑尼亚': { en: 'Tanzania' }, '埃塞俄比亚': { en: 'Ethiopia' },
  '赞比亚': { en: 'Zambia' }, '津巴布韦': { en: 'Zimbabwe' }, '乌干达': { en: 'Uganda' },
  '卢旺达': { en: 'Rwanda' }, '马拉维': { en: 'Malawi' }, '纳米比亚': { en: 'Namibia' },
  '博茨瓦纳': { en: 'Botswana' }, '莱索托': { en: 'Lesotho' }, '斯威士兰': { en: 'Eswatini' },
  '塞拉利昂': { en: 'Sierra Leone' }, '利比里亚': { en: 'Liberia' }, '冈比亚': { en: 'Gambia' },
  '南苏丹': { en: 'South Sudan' }, '索马里': { en: 'Somalia', ar: 'الصومال' },
  '厄立特里亚': { en: 'Eritrea' }, '毛里求斯': { en: 'Mauritius' }, '塞舌尔': { en: 'Seychelles' },
  '毛里塔尼亚': { en: 'Mauritania', ar: 'موريتانيا', fr: 'Mauritanie' },
  // 非洲（阿拉伯/法语）
  '埃及': { en: 'Egypt', ar: 'مصر' }, '利比亚': { en: 'Libya', ar: 'ليبيا' },
  '苏丹': { en: 'Sudan', ar: 'السودان' }, '吉布提': { en: 'Djibouti', fr: 'Djibouti', ar: 'جيبوتي' },
  '摩洛哥': { en: 'Morocco', fr: 'Maroc', ar: 'المغرب' },
  '阿尔及利亚': { en: 'Algeria', fr: 'Algérie', ar: 'الجزائر' },
  '突尼斯': { en: 'Tunisia', ar: 'تونس', fr: 'Tunisie' },
  '科特迪瓦': { en: "Cote d'Ivoire", fr: "Côte d'Ivoire" },
  '塞内加尔': { en: 'Senegal', fr: 'Sénégal' }, '喀麦隆': { en: 'Cameroon', fr: 'Cameroun' },
  '马里': { en: 'Mali', fr: 'Mali' }, '布基纳法索': { en: 'Burkina Faso', fr: 'Burkina Faso' },
  '尼日尔': { en: 'Niger', fr: 'Niger' }, '乍得': { en: 'Chad', fr: 'Tchad', ar: 'تشاد' },
  '几内亚': { en: 'Guinea', fr: 'Guinée' }, '多哥': { en: 'Togo', fr: 'Togo' },
  '贝宁': { en: 'Benin', fr: 'Bénin' }, '加蓬': { en: 'Gabon', fr: 'Gabon' },
  '刚果共和国': { en: 'Republic of Congo', fr: 'Congo' },
  '刚果民主共和国': { en: 'Democratic Republic of Congo', fr: 'Congo RDC' },
  '中非共和国': { en: 'Central African Republic', fr: 'RCA' },
  '布隆迪': { en: 'Burundi', fr: 'Burundi' }, '马达加斯加': { en: 'Madagascar', fr: 'Madagascar' },
  // 非洲（葡语）
  '安哥拉': { en: 'Angola', pt: 'Angola' }, '莫桑比克': { en: 'Mozambique', pt: 'Mozambique' },
  '佛得角': { en: 'Cape Verde', pt: 'Cabo Verde' }, '几内亚比绍': { en: 'Guinea-Bissau', pt: 'Guiné-Bissau' },
  // 南亚/东南亚
  '印度': { en: 'India' }, '孟加拉国': { en: 'Bangladesh' }, '巴基斯坦': { en: 'Pakistan' },
  '斯里兰卡': { en: 'Sri Lanka' }, '尼泊尔': { en: 'Nepal' }, '阿富汗': { en: 'Afghanistan' },
  '越南': { en: 'Vietnam' }, '印度尼西亚': { en: 'Indonesia' }, '泰国': { en: 'Thailand' },
  '马来西亚': { en: 'Malaysia' }, '菲律宾': { en: 'Philippines' }, '缅甸': { en: 'Myanmar' },
  '柬埔寨': { en: 'Cambodia' }, '老挝': { en: 'Laos' }, '新加坡': { en: 'Singapore' },
  '文莱': { en: 'Brunei' }, '东帝汶': { en: 'Timor-Leste' }, '蒙古': { en: 'Mongolia' },
  '巴布亚新几内亚': { en: 'Papua New Guinea' },
  // 大洋洲
  '所罗门群岛': { en: 'Solomon Islands' }, '瓦努阿图': { en: 'Vanuatu' },
  '萨摩亚': { en: 'Samoa' }, '汤加': { en: 'Tonga' },
  '密克罗尼西亚': { en: 'Micronesia' }, '马绍尔群岛': { en: 'Marshall Islands' },
  '帕劳': { en: 'Palau' }, '基里巴斯': { en: 'Kiribati' },
  '图瓦卢': { en: 'Tuvalu' }, '瑙鲁': { en: 'Nauru' },
  // 大洋洲
  '澳大利亚': { en: 'Australia' }, '新西兰': { en: 'New Zealand' }, '斐济': { en: 'Fiji' },
  // 拉美（西班牙语）
  '墨西哥': { en: 'Mexico', es: 'México' }, '哥伦比亚': { en: 'Colombia', es: 'Colombia' },
  '智利': { en: 'Chile', es: 'Chile' }, '秘鲁': { en: 'Peru', es: 'Perú' },
  '阿根廷': { en: 'Argentina', es: 'Argentina' }, '厄瓜多尔': { en: 'Ecuador', es: 'Ecuador' },
  '玻利维亚': { en: 'Bolivia', es: 'Bolivia' }, '巴拿马': { en: 'Panama', es: 'Panamá' },
  '委内瑞拉': { en: 'Venezuela', es: 'Venezuela' }, '巴拉圭': { en: 'Paraguay', es: 'Paraguay' },
  '乌拉圭': { en: 'Uruguay', es: 'Uruguay' }, '危地马拉': { en: 'Guatemala', es: 'Guatemala' },
  '洪都拉斯': { en: 'Honduras', es: 'Honduras' }, '萨尔瓦多': { en: 'El Salvador', es: 'El Salvador' },
  '尼加拉瓜': { en: 'Nicaragua', es: 'Nicaragua' }, '哥斯达黎加': { en: 'Costa Rica', es: 'Costa Rica' },
  '古巴': { en: 'Cuba', es: 'Cuba' }, '多米尼加': { en: 'Dominican Republic', es: 'República Dominicana' },
  // 拉美（葡语）
  '巴西': { en: 'Brazil', pt: 'Brasil' },
  // 拉美（英语）
  '牙买加': { en: 'Jamaica' }, '特立尼达和多巴哥': { en: 'Trinidad and Tobago' },
  '圭亚那': { en: 'Guyana' }, '苏里南': { en: 'Suriname' }, '海地': { en: 'Haiti', fr: 'Haïti' },
  '巴巴多斯': { en: 'Barbados' }, '伯利兹': { en: 'Belize' }, '巴哈马': { en: 'Bahamas' },
  '格林纳达': { en: 'Grenada' }, '圣卢西亚': { en: 'Saint Lucia' },
  '安提瓜和巴布达': { en: 'Antigua and Barbuda' },
  '圣文森特和格林纳丁斯': { en: 'Saint Vincent and the Grenadines' },
  '圣基茨和尼维斯': { en: 'Saint Kitts and Nevis' }, '多米尼克': { en: 'Dominica' },
  // 西欧（法语）
  '比利时': { en: 'Belgium', fr: 'Belgique' },
  // 西非其他
  '赤道几内亚': { en: 'Equatorial Guinea', es: 'Guinea Ecuatorial' },
}

function nameFor(country, lang) {
  const n = COUNTRY_NAME[country]
  if (!n) return country
  return n[lang] || n.en || country
}

const CUSTOMER_TYPE_DESC = {
  '电力EPC':        '电力/输配电领域的 EPC 工程总包商、项目总承包商（承接变电站、输配电线路、电网升级等工程，采购变压器和成套开关设备）',
  '电气承包商':     '电气安装/施工承包商（负责工厂、建筑、基础设施的电气系统安装，采购配电变压器、开关柜、成套设备）',
  '光伏新能源项目方': '太阳能/光伏/风电等新能源项目的开发商或项目方（建设光伏电站、风电场，采购升压变压器、箱变、SVG等配套设备）',
  '当地电气设备经销商': '电气设备经销商、进口商、批发商、贸易商（代理或分销变压器、开关柜等输配电设备，面向工程商或终端用户）',
  '电力公司':       '当地电力公司、电网公司、电力局、配电公司（负责发电/输电/配电/售电，采购主变压器、配电变压器、开关设备用于电网维护和扩容）',
}

const KW = {
  en: {
    core: 'transformer electrical equipment power distribution',
    '电力EPC':            'EPC contractor power substation turnkey electrical project',
    '电气承包商':         'electrical contractor installation company electrical works',
    '光伏新能源项目方':   'solar energy developer PV project renewable energy company',
    '当地电气设备经销商': 'electrical equipment distributor importer dealer supplier',
    '电力公司':           'power utility electricity company grid operator distribution',
  },
  ru: {
    core: 'трансформатор электрооборудование',
    '电力EPC':            'EPC подрядчик подстанция электросеть',
    '电气承包商':         'электрический подрядчик монтаж электроустановок',
    '光伏新能源项目方':   'солнечная энергия разработчик возобновляемая энергия проект',
    '当地电气设备经销商': 'дистрибьютор электрооборудования импортер дилер',
    '电力公司':           'электроэнергетическая компания энергетика сеть',
  },
  fr: {
    core: 'transformateur équipement électrique',
    '电力EPC':            'EPC entrepreneur poste électrique projet clé en main',
    '电气承包商':         'entrepreneur électrique entreprise installation électrique',
    '光伏新能源项目方':   'développeur énergie solaire projet photovoltaïque',
    '当地电气设备经销商': 'distributeur équipement électrique importateur revendeur',
    '电力公司':           'compagnie électrique réseau distribution énergie',
  },
  pt: {
    core: 'transformador equipamento elétrico',
    '电力EPC':            'EPC empreiteiro subestação elétrica projeto chave na mão',
    '电气承包商':         'empreiteiro elétrico empresa instalação elétrica',
    '光伏新能源项目方':   'desenvolvedor energia solar projeto fotovoltaico renovável',
    '当地电气设备经销商': 'distribuidor equipamento elétrico importador revendedor',
    '电力公司':           'empresa elétrica concessionária distribuição energia',
  },
  ar: {
    core: 'محول كهربائي معدات كهربائية',
    '电力EPC':            'مقاول EPC محطة كهربائية مشروع كهربائي',
    '电气承包商':         'مقاول كهربائي شركة تركيب كهربائي',
    '光伏新能源项目方':   'مطور طاقة شمسية مشروع طاقة متجددة',
    '当地电气设备经销商': 'موزع معدات كهربائية مستورد وكيل',
    '电力公司':           'شركة كهرباء توزيع الطاقة شبكة كهربائية',
  },
  es: {
    core: 'transformador equipo eléctrico distribución de energía',
    '电力EPC':            'contratista EPC subestación eléctrica proyecto llave en mano',
    '电气承包商':         'contratista eléctrico empresa instalación eléctrica',
    '光伏新能源项目方':   'desarrollador energía solar proyecto fotovoltaico renovable',
    '当地电气设备经销商': 'distribuidor equipo eléctrico importador revendedor',
    '电力公司':           'empresa eléctrica compañía electricidad distribución red',
  },
  de: {
    core: 'Transformator elektrische Ausrüstung Stromverteilung',
    '电力EPC':            'EPC Auftragnehmer Umspannwerk Generalunternehmer',
    '电气承包商':         'Elektroinstallationsunternehmen Elektrounternehmen',
    '光伏新能源项目方':   'Solarenergie Entwickler Photovoltaik Projekt erneuerbare Energie',
    '当地电气设备经销商': 'Distributor elektrische Ausrüstung Importeur Händler',
    '电力公司':           'Energieversorgungsunternehmen Stromversorger Verteilnetz',
  },
  it: {
    core: 'trasformatore apparecchiature elettriche distribuzione',
    '电力EPC':            'appaltatore EPC sottostazione elettrica progetto chiavi in mano',
    '电气承包商':         'appaltatore elettrico impresa installazione elettrica',
    '光伏新能源项目方':   'sviluppatore energia solare progetto fotovoltaico rinnovabile',
    '当地电气设备经销商': 'distributore apparecchiature elettriche importatore rivenditore',
    '电力公司':           'società elettrica utilità rete distribuzione energia',
  },
}

function langsFor(c) { return REGION_LANG[c] || DEFAULT_LANG }
function buildTasks(a) {
  const tasks = []
  for (const country of a.countries) for (const ct of a.customerTypes) {
    const langs = langsFor(country)
    const langTasks = langs.map(lang => {
      const k = KW[lang] || KW.en
      const c = nameFor(country, lang)
      return { lang, queries: [`${c} ${k.core} ${k[ct]}`, `${c} ${k[ct]} ${k.core} company list`] }
    })
    tasks.push({ country, customerType: ct, langs, langTasks })
  }
  return tasks
}
function domainOf(u) { if (!u) return ''; const m = String(u).toLowerCase().match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/); return m ? m[1] : '' }
// 保留 Latin / Cyrillic / Arabic / Thai / CJK / Hangul / Devanagari 等主要字符集
// 去除标点、空格、连字符，用于公司名去重（没有官网域名时的回退 key）
function normName(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9Ѐ-ӿ؀-ۿ฀-๿一-鿿가-힯ऀ-ॿ]/g, '') }
function dedupeKey(x) { return domainOf(x.website) || normName(x.companyName) }
function dedupe(list) { const seen = new Set(), out = []; for (const x of list) { const k = dedupeKey(x); if (k && !seen.has(k)) { seen.add(k); out.push(x) } } return out }

// ====== Schemas ======

const CANDIDATE_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: { candidates: { type: 'array', items: {
    type: 'object', additionalProperties: false,
    properties: { companyName: { type: 'string' }, city: { type: 'string' }, website: { type: 'string' }, sourceUrl: { type: 'string' } },
    required: ['companyName', 'website', 'sourceUrl'],
  } } },
  required: ['candidates'],
}

// 快速筛查结果：采集基础信息 + 判断是否竞品/无关
const SCREEN_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    city: { type: 'string' }, companySize: { type: 'string' },
    mainProducts: { type: 'string' }, marketCoverage: { type: 'string' },
    industryStanding: { type: 'string' }, customerType: { type: 'string' },
    isCompetitor: { type: 'boolean' }, competitorEvidence: { type: 'string' },
    isIrrelevant: { type: 'boolean' }, notes: { type: 'string' },
  },
  required: ['isCompetitor', 'isIrrelevant'],
}

const EQUIPMENT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    equipmentVoltageLevel: { type: 'string' },
    procurementEvidence: { type: 'string' },
    notes: { type: 'string' },
  },
}

// Stage C：竞品验证 + 评分（专注打分，不做联系方式）
const SCORE_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    matchScore:  { type: 'string', enum: ['A', 'B', 'C'] },
    matchReason: { type: 'string' },
  },
  required: ['matchScore', 'matchReason'],
}

// Stage D：联系方式采集（仅 A/B 级执行，专注找人不做评分）
const CONTACT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    contactsCard: { type: 'string' },
    email:        { type: 'string' },
    whatsapp:     { type: 'string' },
    notes:        { type: 'string' },
  },
  required: [],
}

// ====== 主流程 ======

let A = {}
try { if (typeof args === 'string') A = JSON.parse(args); else if (args && typeof args === 'object') A = args } catch (e) { A = {} }
const countries = Array.isArray(A.countries) ? A.countries : []
const customerTypes = Array.isArray(A.customerTypes) ? A.customerTypes : []
// 注意：perCountryPerType 是每个语言 agent 的目标数，不是每个(国家×类型)任务的总数。
// 双语国家（如摩洛哥 fr+ar+en）最多发现 3×perCountryPerType 家候选后再去重。
const perCountryPerType = Math.min(A.perCountryPerType || 8, 20)
// maxDeepResearch：单次 run 进入 Stage A-D 深度采集的公司数上限，防止超大批次失控
const maxDeepResearch = A.maxDeepResearch || 200

// batchKeys：跨批次已入库域名（excludeDomains 传入），用于区分两类去重计数
// seen：运行时工作集，初始含 batchKeys，发现阶段持续写入本次新发现公司
const batchKeys = new Set(
  Array.isArray(A.excludeDomains) ? A.excludeDomains.map(d => String(d).toLowerCase()) : []
)
const seen = new Set(batchKeys)

if (!countries.length || !customerTypes.length) return { error: 'args.countries 或 args.customerTypes 为空', receivedArgs: (typeof args !== 'undefined' ? args : null) }

phase('搜索规划')
const tasks = buildTasks({ countries, customerTypes })
log(`规划 ${tasks.length} 个搜索任务（${countries.length} 国 × ${customerTypes.length} 类）`)
if (A.dryRun) return { tasks }

const GUARD = '【禁止编造】只列出通过真实联网搜索确认存在的公司；不得编造公司名或网址；不确定就不列。'
let skippedBatch = 0   // 跨批次去重：excludeDomains 预填的已入库公司
let skippedInRun = 0   // 运行时去重：本次 run 内跨任务发现的重复公司

// ── 阶段2-5：全流水线，消除 parallel() 屏障 ──────────────────────────────────
// 原结构：parallel(全量发现) ——等所有任务完成——> pipeline(筛查) -> pipeline(深度采集)
//         最快完成的任务结果要等最慢任务才能进入筛查
// 新结构：pipeline(tasks, 发现, 筛查, 深度采集)
//         每个任务一旦完成发现就立即进入筛查，筛查完就立即进入深度采集
//         Task A 可能已在 Stage C 打分，Task B 还在发现阶段
// ─────────────────────────────────────────────────────────────────────────────
phase('并行发现')
const taskLeads = await pipeline(
  tasks,

  // ── Stage 1: 发现（每语言一个 agent，并行执行）────────────────────────────
  (t) => parallel(t.langTasks.map(lt => () => agent(
    `你是外贸线索调研员。用【${lt.lang}】语言在公开网络查找【${nameFor(t.country, lt.lang)}】的【${CUSTOMER_TYPE_DESC[t.customerType]}】，目标约 ${perCountryPerType} 家，且与变压器/输配电/电气设备相关。\n` +
    `搜索渠道（全部尝试）：\n` +
    `• 谷歌/必应搜索引擎（主力）：${lt.queries.join(' | ')}\n` +
    `• B2B 平台：site:kompass.com OR site:europages.com OR site:dnb.com（搜公司名+国家+行业）\n` +
    `• 行业目录：GlobalSpec、ThomasNet、EngineeringClicks 等\n` +
    `• 谷歌地图商户（搜索当地电气设备公司）\n` +
    `• 当地商会/行业协会成员名录\n` +
    `必须真正调用联网搜索与网页读取。${GUARD}\n` +
    `每家给：公司名、城市、官网URL、信息来源URL。返回 JSON。`,
    { label: `发现:${t.country}/${t.customerType}/${lt.lang}`, phase: '并行发现', schema: CANDIDATE_SCHEMA, agentType: 'Explore', model: 'sonnet' }
  ).then(r => (r?.candidates || []).map(c => ({ ...c, country: t.country, customerType: t.customerType })))
  )).then(arrays => {
    const combined = arrays.filter(Boolean).flat()
    const fresh = []
    for (const c of combined) {
      const k = dedupeKey(c)
      if (k && seen.has(k)) {
        if (batchKeys.has(k)) { skippedBatch++ } else { skippedInRun++ }
        continue
      }
      if (k) seen.add(k)
      fresh.push(c)
    }
    log(`${t.country}/${t.customerType}: ${t.langs.length} 语言并行，发现 ${combined.length} 家，去重后 ${fresh.length} 家进入筛查`)
    return fresh
  }),

  // ── Stage 2: 快速筛查 ────────────────────────────────────────────────────
  // 接收本任务的 fresh 候选列表，并行筛查后分流为 { worthy, rejected }
  (freshCandidates) => {
    if (!freshCandidates || !freshCandidates.length) return { worthy: [], rejected: [] }
    return parallel(freshCandidates.map(cand => () => agent(
      `快速核查公司【${cand.companyName}】（${cand.country}），官网：${cand.website}\n\n` +
      `【查找渠道，按序执行】\n` +
      `① 打开官网首页 + About/Products 页（必须执行）\n` +
      `② 谷歌搜：「${cand.companyName} ${cand.country} company profile」\n` +
      `③ LinkedIn 公司主页（快速扫描简介）\n\n` +
      `【判断规则，二选一】\n` +
      `A. 是否是本地变压器制造商（自行生产变压器，非采购方）？\n` +
      `   判断依据：官网含"we manufacture transformers/power transformers"、自有品牌变压器型号、变压器生产线/车间照片，\n` +
      `   或 LinkedIn/谷歌搜索结果中被定性为变压器制造商。\n` +
      `   ⚠️ 注意：只生产开关柜/成套设备但不生产变压器的公司，不算竞品（isCompetitor=false），\n` +
      `   因为其客户仍有变压器采购需求，可作为潜在客户开发。\n` +
      `   → isCompetitor=true，competitorEvidence 注明来源（如"官网Products页列出自有变压器型号XXX"）\n` +
      `B. 是否完全与电气设备无关（如纯食品/纺织/IT/金融，主营业务无任何电气相关）？\n` +
      `   → isIrrelevant=true\n` +
      `C. 其他（不确定、可能相关、需进一步研究）→ isCompetitor=false，isIrrelevant=false\n\n` +
      `同时采集基础信息（后续深度阶段直接复用）：\n` +
      `- city（城市，中文）\n` +
      `- companySize（大/中/小/员工数，拿不到留空）\n` +
      `- mainProducts（主营，中文，简短）\n` +
      `- marketCoverage（市场覆盖地区，简短，推断可接受）\n` +
      `- industryStanding（行业地位，简短，推断可接受）\n` +
      `- customerType（电力EPC / 电气承包商 / 光伏新能源项目方 / 当地电气设备经销商 / 电力公司 / 本地变压器制造商-竞品 / 其他）\n` +
      `- notes（备注；官网无法访问则注明；若判竞品必须说明判断来源）\n\n` +
      `【判断原则】不确定时选 C（isCompetitor=false），宁漏勿错，深度阶段再最终确认。\n` +
      `【禁止编造】所有判断必须来自真实打开的页面或搜索结果。返回 JSON。`,
      { label: `筛查:${cand.companyName.substring(0, 25)}`, phase: '快速筛查', schema: SCREEN_SCHEMA, agentType: 'Explore', model: 'sonnet' }
    ).then(r => r ? { ...cand, ...r } : { ...cand, isCompetitor: false, isIrrelevant: false })))
    .then(results => ({
      worthy: results.filter(r => r && !r.isCompetitor && !r.isIrrelevant),
      rejected: results
        .filter(r => r && (r.isCompetitor || r.isIrrelevant))
        .map(r => ({
          companyName: r.companyName, customerType: r.customerType || '',
          matchScore: 'C',
          matchReason: r.isCompetitor
            ? `初筛确认为本地制造商/竞品（${r.competitorEvidence || '见notes'}）`
            : '初筛确认与电气设备无关',
          country: r.country, city: r.city || '', companySize: r.companySize || '',
          website: r.website || '', contactsCard: '', email: '', whatsapp: '',
          mainProducts: r.mainProducts || '', equipmentLabel: r.isCompetitor ? '竞品-不适用' : '其他',
          marketCoverage: r.marketCoverage || '', industryStanding: r.industryStanding || '',
          sourceUrl: r.sourceUrl || '', notes: r.notes || '',
          followUpStatus: '不跟进', followUpCount: '0',
        }))
    }))
  },

  // ── Stage 3: 深度采集（A→B→C→D），仅对 worthy 执行 ──────────────────────
  ({ worthy, rejected }) => {
    if (!worthy || !worthy.length) return rejected || []
    // 单次 run 全局深度采集上限：超出部分降为 B 级占位，避免 agent 数失控
    const cap = maxDeepResearch
    const overCap = worthy.length > cap ? worthy.slice(cap).map(r => ({
      ...r, matchScore: 'B', matchReason: '已超出本批深度采集上限，待下批处理',
      followUpStatus: '未跟进', followUpCount: '0', contactsCard: '', email: '', whatsapp: '',
    })) : []
    const toProcess = worthy.length > cap ? worthy.slice(0, cap) : worthy
    return pipeline(
      toProcess,

      // Stage A: 采购数据查找（多渠道，专找电压等级和项目案例）
      (rec) => {
        if (!rec) return null
        const name = rec.companyName
        return agent(
          `你是外贸采购数据研究员。专门查找【${name}】（${rec.country}）实际采购或销售的变压器/电气设备参数。官网：${rec.website}\n\n` +
          `【查找渠道，全部尝试】\n` +
          `① 官网 Projects / Case Studies / 项目案例 / References 页面 → 找项目中出现的设备电压等级\n` +
          `② 官网 Products / Specifications / Catalog 页面 → 找产品规格参数列表中的电压等级\n` +
          `③ 谷歌搜：「${name} transformer kV」、「${name} substation project」、「${name} power transformer specification」、「${name} 变压器」\n` +
          `④ 行业新闻/媒体报道：谷歌搜「${name} project news」、「${name} contract award」、「${name} power project」\n` +
          `⑤ 招标公告/政府采购文件：谷歌搜「${name} tender」、「${name} procurement notice」\n` +
          `⑥ 贸易数据平台（ImportGenius / Panjiva 免费摘要）：搜该公司进出口记录中的变压器型号\n` +
          `⑦ 行业协会/展会资料：搜该公司参展/发布的产品手册\n\n` +
          `【返回规则】\n` +
          `- equipmentVoltageLevel：找到则填具体等级，如"110kV"、"35kV, 10kV"；多个用逗号分隔；未找到则留空\n` +
          `- procurementEvidence：简述证据（项目名、页面URL或媒体来源）；未找到填"未找到具体采购记录"\n` +
          `- notes：补充说明\n` +
          `【禁止编造】只写实际找到的数据，找不到就留空，不要推断。返回 JSON。`,
          { label: `采购:${name.substring(0, 30)}`, phase: '深度采集', schema: EQUIPMENT_SCHEMA, agentType: 'Explore', model: 'sonnet' }
        ).then(eq => {
          if (!eq) return rec
          // 若 procurementEvidence 含 URL 且原 sourceUrl 为空，用该 URL 补充
          const evidenceUrl = (eq.procurementEvidence || '').match(/https?:\/\/[^\s,）)】]+/)
          const sourceUrl = rec.sourceUrl || (evidenceUrl ? evidenceUrl[0] : '')
          return {
            ...rec,
            equipmentVoltageLevel: eq.equipmentVoltageLevel || '',
            procurementEvidence: eq.procurementEvidence || '',
            notes: [rec.notes, eq.notes].filter(Boolean).join('\n').trim(),
            sourceUrl,
          }
        })
      },

      // Stage B（JS）: 设备标签合成，零 token
      (rec) => {
        if (!rec) return null
        if (rec.equipmentVoltageLevel && rec.equipmentVoltageLevel.trim()) {
          return { ...rec, equipmentLabel: rec.equipmentVoltageLevel.trim() }
        }
        return {
          ...rec,
          equipmentLabel: '其他',
          notes: (rec.notes ? rec.notes + '\n' : '') + '⚠️ 未找到具体设备采购数据，equipmentLabel 需人工核查',
        }
      },

      // Stage C: 竞品最终确认 + 评分
      (rec) => {
        if (!rec) return null
        const name = rec.companyName
        const { isCompetitor, isIrrelevant, competitorEvidence,
                equipmentVoltageLevel, ...displayRec } = rec

        return agent(
          `【竞品验证 + 评分】目标公司资料：${JSON.stringify(displayRec)}\n\n` +
          `背景：科润智控是中国变压器/输配电设备出口商，目标是找会采购/进口/经销我方产品的海外买家。\n\n` +
          `═══ 第一步：竞品最终确认 ═══\n` +
          `判断标准：该公司是否自行生产变压器（transformer）。只生产开关柜/成套设备但不造变压器的公司不算竞品。\n` +
          `主动搜索以下渠道（不能只靠已有 notes）：\n` +
          `• 谷歌：「${name} transformer manufacturer」「${name} power transformer production」「${name} transformer factory」\n` +
          `• Kompass / Europages / D&B：行业分类是否含"transformer manufacturer"\n` +
          `• LinkedIn：公司简介是否自称变压器制造商\n` +
          `• 官网/notes（参考，不作唯一依据）\n` +
          `两条及以上渠道确认自产变压器 → matchScore="C"，matchReason 注明来源\n` +
          `（如仅确认生产开关柜/MCC/配电板，不构成竞品，继续第二步评分）\n\n` +
          `═══ 第二步：评分 ═══\n` +
          `（竞品确认触发则直接 C，否则按以下标准）\n` +
          `A = 明确采购/经销变压器/输配电设备 + 有具体电压等级或项目案例（非推断）\n` +
          `B = 业务相关但缺具体设备数据，或背景信息不完整\n` +
          `C = 边缘相关、与电气设备完全无关、或竞品确认触发\n\n` +
          `matchReason：一句中文说明评分理由（如"南非中型EPC商，有35kV变电站项目案例"）\n` +
          `只返回 matchScore 和 matchReason，其他字段不需要。`,
          { label: `打分:${name.substring(0, 30)}`, phase: '验证打分', schema: SCORE_SCHEMA, agentType: 'Explore', model: 'sonnet' }
        ).then(r => r
          ? { ...displayRec, matchScore: r.matchScore, matchReason: r.matchReason, followUpStatus: '未跟进', followUpCount: '0' }
          : { ...displayRec, matchScore: 'C', matchReason: '打分 agent 返回空，降级处理', followUpStatus: '未跟进', followUpCount: '0' }
        )
      },

      // Stage D: 联系方式采集（C 级在 JS 里跳过，零 token）
      (rec) => {
        if (!rec) return null
        if (rec.matchScore === 'C') return { ...rec, contactsCard: '', email: '', whatsapp: '' }

        const name = rec.companyName
        return agent(
          `【联系方式查找】目标公司：${name}（${rec.country}），官网：${rec.website || '未知'}\n` +
          `评分：${rec.matchScore}，主营：${rec.mainProducts || '未知'}\n\n` +
          `请专注查找决策人或采购相关联系方式，全力挖掘以下渠道：\n` +
          `① 官网 Contact / Team / About 页 → CEO / Owner / GM / 采购总监 / Project Manager 的姓名、邮箱、WhatsApp\n` +
          `② LinkedIn → 公司主页 → 管理层/采购人员联系方式\n` +
          `③ 谷歌搜：「${name} CEO email」「${name} procurement manager contact」「${name} whatsapp」\n` +
          `④ Kompass / Europages → 企业档案主联系人\n` +
          `⑤ ZoomInfo / RocketReach 免费公开页面\n\n` +
          `返回格式：\n` +
          `- contactsCard：每个联系人一行「姓名 | 职务 | email | whatsapp」；通用邮箱用「通用 | - | info@xxx.com | -」；无则留空\n` +
          `- email：最优先邮箱（个人 > 部门 > 通用），无则留空\n` +
          `- whatsapp：找到的号码，无则留空\n` +
          `- notes：补充说明（可留空）\n` +
          `【禁止编造】邮箱和号码必须来自真实打开的页面，不确定就留空。`,
          { label: `联系:${name.substring(0, 30)}`, phase: '验证打分', schema: CONTACT_SCHEMA, agentType: 'Explore', model: 'sonnet' }
        ).then(r => r
          ? { ...rec, contactsCard: r.contactsCard || '', email: r.email || '', whatsapp: r.whatsapp || '',
              notes: [rec.notes, r.notes].filter(Boolean).join('\n').trim() }
          : { ...rec, contactsCard: '', email: '', whatsapp: '' }
        )
      }
    ).then(deep => [...(rejected || []), ...overCap, ...deep.filter(Boolean)])
  }
)

const finalLeads = taskLeads.filter(Boolean).flat()
const stats = {
  countries, customerTypes,
  found: finalLeads.length,
  skippedBatch: skippedBatch,
  skippedInRun: skippedInRun,
  screenRejected: finalLeads.filter(l => l.followUpStatus === '不跟进').length,
  deepResearched: finalLeads.filter(l => l.followUpStatus !== '不跟进').length,
  withWhatsapp: finalLeads.filter(l => l.whatsapp && l.whatsapp.trim()).length,
  withPersonalEmail: finalLeads.filter(l => {
    const e = (l.email || '').toLowerCase()
    const GENERIC = ['info@','contact@','sales@','admin@','support@','office@',
                     'purchase@','enquiry@','enquiries@','hello@','mail@','marketing@',
                     'service@','general@','noreply@','no-reply@','webmaster@','hr@']
    return e && !GENERIC.some(p => e.startsWith(p))
  }).length,
  withEmail: finalLeads.filter(l => l.email && l.email.trim()).length,
  withPreciseEquipment: finalLeads.filter(l => l.equipmentLabel && l.equipmentLabel !== '其他' && l.equipmentLabel !== '竞品-不适用' && !(l.notes || '').includes('推断值')).length,
  A: finalLeads.filter(l => l.matchScore === 'A').length,
  B: finalLeads.filter(l => l.matchScore === 'B').length,
  C: finalLeads.filter(l => l.matchScore === 'C').length,
}
log(`完成：${stats.found} 家 | 初筛淘汰=${stats.screenRejected} | 深度采集=${stats.deepResearched} | 跨批跳过=${stats.skippedBatch} | 本批内重复=${stats.skippedInRun} | WhatsApp=${stats.withWhatsapp} | 个人邮箱=${stats.withPersonalEmail} | 精准设备标签=${stats.withPreciseEquipment} | A/B/C=${stats.A}/${stats.B}/${stats.C}`)
return { leads: finalLeads, stats }
