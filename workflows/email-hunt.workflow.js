export const meta = {
  name: 'email-hunt',
  description: '为526家只有通用邮箱的公司补充个人联系人邮箱',
  phases: [
    { title: '个人邮箱挖掘' },
  ],
}

const SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    recordId:     { type: 'string' },
    contactsCard: { type: 'string' },
    email:        { type: 'string' },
    whatsapp:     { type: 'string' },
  },
  required: ['recordId'],
}

const companies = [
    {
        "recordId":  "recvnig2wHhCIC",
        "companyName":  "GESELEC S.A.C. (Gestión y Ejecución Sistemas Electromecánicos)",
        "country":  "秘鲁",
        "website":  "https://geselec-sac.com",
        "existingEmail":  "ventas@geselec-sac.com",
        "contactsCard":  "Socorro Chinchay | Ejecutiva Comercial | - | -\nYesenia Romero Chunga | Jefa de Administración | - | -\nJulio Pérez Chinchay | Ingeniero Mecánico Electricista | - | -\n通用 | - | ventas@geselec-sac.com | -"
    },
    {
        "recordId":  "recvnicJcOKGDa",
        "companyName":  "Assent Trading",
        "country":  "阿联酋",
        "website":  "https://assent.co.ae",
        "existingEmail":  "info@assent.co.ae",
        "contactsCard":  "Tanvir Ahmed | CEO \u0026 Founder / Commercial Manager | - | -\nFaisal | Sales Manager | - | -\nAbd El | Branch Manager (UAE \u0026 Oman) | - | -\n通用 | - | info@assent.co.ae | -\n通用 | - | sales@assent.co.ae | -\n通用 | - | atg@eim.ae | -"
    },
    {
        "recordId":  "recvnicJcOLri8",
        "companyName":  "Arabian Transformers Co. (ATC)",
        "country":  "沙特阿拉伯",
        "website":  "https://www.arabiantransformers.com",
        "existingEmail":  "info@arabiantransformers.com",
        "contactsCard":  "Mohammad Noba | CEO | - | -\nEsam Almulla | CFO | - | -\nMohamed Abdul Rahim | Area Sales Manager | - | -\n通用 | - | info@arabiantransformers.com | -\n通用 | - | sales@arabiantransformers.com | -"
    },
    {
        "recordId":  "recvnig2wHHwFb",
        "companyName":  "EECOL Electric (EECOL Industrial Electric Sudamerica Ltda.)",
        "country":  "智利",
        "website":  "https://eecol.cl",
        "existingEmail":  "santiago@eecol.cl",
        "contactsCard":  "Romelio Ibacache | Gerente General | - | -\n通用 | - | santiago@eecol.cl | -\n通用（工业部） | - | divisionindustrial@eecol.cl | -\n通用（网络销售） | - | ventasweb@eecol.cl | -"
    },
    {
        "recordId":  "recvnicJcOWgKL",
        "companyName":  "Al Kiyumi Electric \u0026 Trading Co. LLC",
        "country":  "阿曼",
        "website":  "https://alkiyumielectric.com",
        "existingEmail":  "info@alkiyumielectric.com",
        "contactsCard":  "通用 | - | info@alkiyumielectric.com | -\nTushar Hamlai | General Manager | - | -"
    },
    {
        "recordId":  "recvnirsSUETOY",
        "companyName":  "Electrical Projects Company (EPC Kuwait)",
        "country":  "科威特",
        "website":  "https://www.epckw.com",
        "existingEmail":  "info@epckw.com",
        "contactsCard":  "通用 | - | info@epckw.com | -"
    },
    {
        "recordId":  "recvnigYEzXDtG",
        "companyName":  "ENPROM Sp. z o.o.",
        "country":  "波兰",
        "website":  "https://www.enprom.pl/en/",
        "existingEmail":  "office@enprom.pl",
        "contactsCard":  "Mariusz Targowski | CEO (Prezes) | - | -\nIwona Gogolewska | Kierownik działu zakupów (采购部经理) | - | -\n通用 | - | office@enprom.pl | -"
    },
    {
        "recordId":  "recvnilDYulMmJ",
        "companyName":  "SEGC SARL – Sénégalaise d\u0027Électricité et de Génie Civil",
        "country":  "塞内加尔",
        "website":  "https://www.segc-sarl.sn/",
        "existingEmail":  "segcsarl@orange.sn",
        "contactsCard":  "通用 | - | segcsarl@orange.sn | -"
    },
    {
        "recordId":  "recvnirsSUguk8",
        "companyName":  "Al Hamad Trading \u0026 Contracting Est W.L.L",
        "country":  "卡塔尔",
        "website":  "https://ahtqatar.com",
        "existingEmail":  "info@alhamadtrading.com",
        "contactsCard":  "通用 | - | info@alhamadtrading.com | -\nAbdul Rahman | Senior Manager EMD (销售/服务/业务拓展) | - | -\nHabeeb Rahim | 文控兼采购 | - | -\nSamynathan Pitchiah | 招标与项目工程师 | - | -\nJoseph Varghese | 项目经理 | - | -"
    },
    {
        "recordId":  "recvnicuhLoHwE",
        "companyName":  "Basic Power Engineering Limited (BPEL)",
        "country":  "孟加拉国",
        "website":  "https://bpelbd.com",
        "existingEmail":  "info@bpelbd.com",
        "contactsCard":  "MD. Shamsur Rahman | CEO | - | -\nMohammed Jahir Uddin | Chairman | - | -\nOhiduzzaman | Managing Director | - | -\n通用 | - | info@bpelbd.com | -\n通用 | - | service.24hours@bpelbd.com | -\n通用 | IT Manager | itmanager@bpelbd.com | -"
    },
    {
        "recordId":  "recvnilDYugkfL",
        "companyName":  "Elecnor Cameroun (Elecnor Group)",
        "country":  "喀麦隆",
        "website":  "https://www.elecnor.com",
        "existingEmail":  "elecnor@elecnor.com",
        "contactsCard":  "Pedro Javier Deniz Deniz | 总经理 (General Director, Cameroun) | - | -\n通用 | - | elecnor@elecnor.com | -"
    },
    {
        "recordId":  "recvnig2wHGzar",
        "companyName":  "NDU TradeChile Limitada (Importadora Trade Chile)",
        "country":  "智利",
        "website":  "https://www.ndutrade.cl",
        "existingEmail":  "ventas@ndutrade.cl",
        "contactsCard":  "Yurvi Cristina Rodriguez Gimenez | Senior Technical Commercial Manager | - | -\n通用 | - | ventas@ndutrade.cl | -\n通用 | - | gteventas@tradelec.cl | -\n通用 | - | administracion@tradelec.cl | -"
    },
    {
        "recordId":  "recvni8IRJfEZr",
        "companyName":  "MN Holdings Berhad",
        "country":  "马来西亚",
        "website":  "https://mnholdings.com.my/",
        "existingEmail":  "enquiry@mnholdings.com.my",
        "contactsCard":  "通用 | - | enquiry@mnholdings.com.my | -"
    },
    {
        "recordId":  "recvnilDYuFbZs",
        "companyName":  "LTS Group (Lusaka Telecom Solutions)",
        "country":  "赞比亚",
        "website":  "https://lusaka-telecom.com",
        "existingEmail":  "sales@ltsgroup.co",
        "contactsCard":  "Mahmoud Hegazy | Managing Director | - | -\nAhmed Elbadawey | General Manager | - | -\n通用 | - | sales@ltsgroup.co | -\n通用 | - | procurement@lusaka-telecom.com | -"
    },
    {
        "recordId":  "recvnicuhLpod5",
        "companyName":  "Integrated Marketing Inc",
        "country":  "印度",
        "website":  "https://integratedgroup.asia",
        "existingEmail":  "enquiry@integratedgroup.asia",
        "contactsCard":  "Mr. Abhay Asole | Proprietor | - | -\nS Dhoke | Manager | - | -\n通用 | - | enquiry@integratedgroup.asia | 09054586582"
    },
    {
        "recordId":  "recvninCcwSIc6",
        "companyName":  "Elecdor S.A. (Elecnor Ecuador)",
        "country":  "厄瓜多尔",
        "website":  "https://www.elecnor.ec",
        "existingEmail":  "elecdor@elecnor.com",
        "contactsCard":  "通用 | - | elecdor@elecnor.com | -\n通用(电杆-基多) | - | postes.quito@elecnor.com | -\n通用(电杆-瓜亚基尔) | - | postes.guayaquil@elecnor.com | -"
    },
    {
        "recordId":  "recvnik6IxX4AR",
        "companyName":  "Daluw",
        "country":  "土库曼斯坦",
        "website":  "https://daluw.biz",
        "existingEmail":  "market@daluw.biz",
        "contactsCard":  "通用 | - | market@daluw.biz | -"
    },
    {
        "recordId":  "recvni9FGq7Gv0",
        "companyName":  "Elsewedy Electric",
        "country":  "埃及",
        "website":  "https://www.elsewedyelectric.com",
        "existingEmail":  "info@elsewedy.com",
        "contactsCard":  "通用 | - | info@elsewedy.com | -"
    },
    {
        "recordId":  "recvnig2wHDquJ",
        "companyName":  "Trianon Energo S.A.",
        "country":  "秘鲁",
        "website":  "https://www.grupotrianon.com/trianon-energo/",
        "existingEmail":  "ventas@grupotrianon.com",
        "contactsCard":  "通用 | - | ventas@grupotrianon.com | -\n通用(阿雷基帕办公室) | - | arequipa@grupotrianon.com | +51 968 662 338"
    },
    {
        "recordId":  "recvnik6IxJjAI",
        "companyName":  "Masdar (Abu Dhabi Future Energy Company)",
        "country":  "土库曼斯坦",
        "website":  "https://masdar.ae",
        "existingEmail":  "press@masdar.ae",
        "contactsCard":  "通用 | - | press@masdar.ae | -"
    },
    {
        "recordId":  "recvnilDYuPfdZ",
        "companyName":  "NAHM Engineering",
        "country":  "埃塞俄比亚",
        "website":  "https://www.nahmeng.com",
        "existingEmail":  "info@nahmeng.com",
        "contactsCard":  "通用 | - | info@nahmeng.com | -"
    },
    {
        "recordId":  "recvni8IRJnIfH",
        "companyName":  "Thai Meidensha Co., Ltd.",
        "country":  "泰国",
        "website":  "https://www.meidensha.com/tmd/",
        "existingEmail":  "tmdsr@tmd.co.th",
        "contactsCard":  "Atsushi Nakano | Managing Director | - | -\n通用 | Suvarnabhumi Center | tmdsr@tmd.co.th | -\n通用 | Navanakorn Center | tmdnv@tmd.co.th | -\n通用 | Chonburi Center | tmdcb@tmd.co.th | -"
    },
    {
        "recordId":  "recvnicuhLOO0K",
        "companyName":  "Expel Prosys Private Limited",
        "country":  "印度",
        "website":  "https://expelprosys.com",
        "existingEmail":  "info@expelprosys.com",
        "contactsCard":  "通用 | - | info@expelprosys.com | -\nChirag Shah | Director | - | -\nKeil Shah | Director | - | -\nManoj Patel | Director | - | -\nSalim Rana | Procurement | - | -\nGhanshyam Kevadia | Project Execution \u0026 Procurement | - | -"
    },
    {
        "recordId":  "recvnik6IxHtEF",
        "companyName":  "EMTA Group (Emta Energy)",
        "country":  "土库曼斯坦",
        "website":  "https://emtagroup.com/en/home/",
        "existingEmail":  "info@emta.com.tr",
        "contactsCard":  "通用 | - | info@emta.com.tr | -"
    },
    {
        "recordId":  "recvnicuhLyXOj",
        "companyName":  "ZB \u0026 Sons Services (Pvt) Ltd",
        "country":  "巴基斯坦",
        "website":  "https://zbsons.com",
        "existingEmail":  "info@zbsons.com",
        "contactsCard":  "Muhammad Bukhtiar-ul-Haq | 业主/Proprietor | - | -\n通用 | - | info@zbsons.com | -"
    },
    {
        "recordId":  "recvni9FGqwRdj",
        "companyName":  "Bouygues E\u0026S Côte d\u0027Ivoire",
        "country":  "科特迪瓦",
        "website":  "https://www.bouygues-es.com",
        "existingEmail":  "byes.ci@bouygues-es.com",
        "contactsCard":  "Philippe Choyer | Président-Directeur Général | - | -\n通用 | - | byes.ci@bouygues-es.com | -\n通用 | - | secretariat@bouygues-es.com | -"
    },
    {
        "recordId":  "recvnirsSUna1S",
        "companyName":  "Electro Trade Co. W.L.L.",
        "country":  "卡塔尔",
        "website":  "https://www.electrotrade.qa",
        "existingEmail":  "electrotrade@aamotors.com",
        "contactsCard":  "Haitham Ahmad | General Manager | - | -\nYazan Mustafa | Chief Operating Officer (C\u0026I Division) | - | -\nSuresh George | Sales Manager | - | -\n通用 | - | electrotrade@aamotors.com | -"
    },
    {
        "recordId":  "recvnilDYuEups",
        "companyName":  "PowerChina International Group Ltd. (Zambia)",
        "country":  "赞比亚",
        "website":  "https://en.powerchina.cn",
        "existingEmail":  "overseas@powerchina.cn",
        "contactsCard":  "通用 | - | overseas@powerchina.cn | -"
    },
    {
        "recordId":  "recvni9FGqK1Es",
        "companyName":  "Clemessy Maroc (Eiffage Énergie Systèmes / RMT)",
        "country":  "摩洛哥",
        "website":  "https://fr.rmt.clemessy.com",
        "existingEmail":  "-",
        "contactsCard":  "Talal Nourre | Directeur général | - | -\nAyoub Gacha | Site Manager | - | -\nFadil El Mehdi | Responsable HSE de projet | - | -"
    },
    {
        "recordId":  "recvnilDYuRS0w",
        "companyName":  "LSE – Les Spécialistes de l\u0027Energie",
        "country":  "塞内加尔",
        "website":  "https://www.lse-energies.com/",
        "existingEmail":  "lse@vinci-construction.com",
        "contactsCard":  "Fréderic BEAUNE | Directeur Général | - | -\nMareme Djiba | Adjointe Responsable Achat Transit | - | -\n通用 | - | lse@vinci-construction.com | -"
    },
    {
        "recordId":  "recvnilDYuyCfA",
        "companyName":  "Giant Distributing Agents Electrical Wholesaler",
        "country":  "赞比亚",
        "website":  "未找到",
        "existingEmail":  "giant@microlink.zm",
        "contactsCard":  "通用 | - | giant@microlink.zm | -"
    },
    {
        "recordId":  "recvnigYEz8DMn",
        "companyName":  "IMEFY Polska Sp. z o.o.",
        "country":  "波兰",
        "website":  "https://imefy.com/en/imefy-polska/",
        "existingEmail":  "imefy@imefy.com",
        "contactsCard":  "通用 | - | imefy@imefy.com | -\nJoanna Sadowska | Key Account Manager (IMEFY S.L.) | - | -"
    },
    {
        "recordId":  "recvnicuhLKyBC",
        "companyName":  "Electric Gear Corporation (PVT) LTD",
        "country":  "巴基斯坦",
        "website":  "https://electric-gears.com.pk",
        "existingEmail":  "mailus@eletric-gears.com.pk",
        "contactsCard":  "Hassaan Hashmi | Manager Admin / Public Relations | - | -\nAnzar Ali | Assistant Manager, Compliance | - | -\nMuhammad Naseem | Manager, Compliance | - | -\n通用 | - | mailus@eletric-gears.com.pk | -"
    },
    {
        "recordId":  "recvni8IRJLAdB",
        "companyName":  "Sino-Thai Engineering \u0026 Construction Public Company Limited (STECON)",
        "country":  "泰国",
        "website":  "https://www.stecon.co.th",
        "existingEmail":  "information@stecon.co.th",
        "contactsCard":  "通用(项目建议) | - | information@stecon.co.th | -\n通用(投资者关系) | - | ir@stecon.co.th | -\n通用(企业传播) | - | prstecon@stecon.co.th | -\nKok Suttipon | Assistant Vice President, Mechanical Procurement | - | -"
    },
    {
        "recordId":  "recvni9FGq3H6x",
        "companyName":  "MEETCO - Middle East Engineering \u0026 Trading Co.",
        "country":  "埃及",
        "website":  "https://meetco.com.eg",
        "existingEmail":  "info@meetco.com.eg",
        "contactsCard":  "通用 | - | info@meetco.com.eg | -"
    },
    {
        "recordId":  "recvni9FGqTQg3",
        "companyName":  "Tropical Cable \u0026 Conductor Ltd",
        "country":  "加纳",
        "website":  "https://tropicalcables.com",
        "existingEmail":  "sales@tropicalcables.com",
        "contactsCard":  "Tony Oteng-Gyasi | Chairman | - | -\nDr. Eric Charles Pierre Waldner | Managing Director | - | -\nWisdom Q. Ahorney | General Manager | - | -\n通用 | - | info@tropicalcables.com | -\n通用 | Sales | sales@tropicalcables.com | -"
    },
    {
        "recordId":  "recvnik6IxRkp8",
        "companyName":  "ОсОО «Электросила» (Electrosila)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://electrosila.kg",
        "existingEmail":  "info@electrosila.kg",
        "contactsCard":  "Водянов А.Р. | 董事/Директор | - | -\n通用 | - | info@electrosila.kg | -\n通用 | - | electro_sila@mail.ru | -"
    },
    {
        "recordId":  "recvnig2wHqkOK",
        "companyName":  "Transformadores y Estabilizadores J. Pedraza y Cía. Ltda.",
        "country":  "哥伦比亚",
        "website":  "https://www.pedrazatjp.com",
        "existingEmail":  "ventas@pedrazatjp.com",
        "contactsCard":  "通用 | - | ventas@pedrazatjp.com | +57 310 566 0118"
    },
    {
        "recordId":  "recvnicJcORSFF",
        "companyName":  "United Engineering Projects Company L.L.C (UEP)",
        "country":  "阿曼",
        "website":  "https://www.uepoman.com",
        "existingEmail":  "uepcom@omantel.net.om",
        "contactsCard":  "Majid D. Hammoudeh | CEO | - | -\nS. Thiruambalam | General Manager | - | -\nHamad Juma Al Nasri | Executive Chairman | - | -\n通用 | - | uepcom@omantel.net.om | -"
    },
    {
        "recordId":  "recvnhHDSQo8Ia",
        "companyName":  "ANKA Global Group LLP",
        "country":  "哈萨克斯坦",
        "website":  "https://ankaglobal-group.com/en",
        "existingEmail":  "Marketing@anka.construction",
        "contactsCard":  "通用 | - | Marketing@anka.construction | +77020072076\n通用 | - | info@anka.construction | -"
    },
    {
        "recordId":  "recvnicuhLgbYA",
        "companyName":  "Bajel Projects Limited",
        "country":  "印度",
        "website":  "https://www.bajelprojects.com",
        "existingEmail":  "scm@bajelprojects.com",
        "contactsCard":  "Ashish Kulkarni | AVP Procurement / SCM Head (PD) | - | -\nDeepak Menon | Manager, Procurement | - | -\n通用 | - | scm@bajelprojects.com | -\n通用 | - | pt@bajelprojects.com | -\n通用 | - | pd@bajelprojects.com | -\n通用 | - | legal@bajelprojects.com | -"
    },
    {
        "recordId":  "recvnhxt0zVB4B",
        "companyName":  "Africa Switchgear (Pty) Ltd",
        "country":  "南非",
        "website":  "https://africaswitchgear.co.za/",
        "existingEmail":  "sales@africaswitchgear.co.za",
        "contactsCard":  "Ryan Moir | Director | - | -\n通用 | - | sales@africaswitchgear.co.za | -\n通用 | 招标采购 | tenderpricing@africaswitchgear.co.za | -"
    },
    {
        "recordId":  "recvnigYEzCPkL",
        "companyName":  "ITG LLC",
        "country":  "格鲁吉亚",
        "website":  "http://www.itg.ge",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnig2wHMqFM",
        "companyName":  "EIMPSA - Eléctricos Importados S.A.S.",
        "country":  "哥伦比亚",
        "website":  "https://www.eimpsa.com/web/",
        "existingEmail":  "ventas@eimpsa.com.co",
        "contactsCard":  "通用 | - | ventas@eimpsa.com.co | -\n通用 | - | servicliente@eimpsa.com.co | -"
    },
    {
        "recordId":  "recvni9FGqyL5A",
        "companyName":  "SOTELEC S.A.R.L.",
        "country":  "摩洛哥",
        "website":  "https://www.sotelecmaroc.com",
        "existingEmail":  "sotelec@sotelec.ma",
        "contactsCard":  "Said Amaiche | 总经理/Gérant | - | -\nAhmed Amaiche | 总经理/Gérant | - | -\nKhalid Amaiche | 商务总监/Directeur Commercial | - | -\nHanane Amaiche | 采购总监/Directeur Achat | - | -\n通用 | - | sotelec@sotelec.ma | -"
    },
    {
        "recordId":  "recvnig2wHymto",
        "companyName":  "Dielco S.A.S.",
        "country":  "哥伦比亚",
        "website":  "https://www.dielco.co",
        "existingEmail":  "mercadeo@dielco.co",
        "contactsCard":  "通用 | - | mercadeo@dielco.co | +57 318 363 6977\n通用(工程服务) | - | dirserviciosing@dielco.net | -"
    },
    {
        "recordId":  "recvnig2wHMWmc",
        "companyName":  "Esinel Ingenieros",
        "country":  "智利",
        "website":  "https://esinel.cl",
        "existingEmail":  "esinel@esinel.cl",
        "contactsCard":  "Luis Morales | Gerente General | - | -\nJesús Araujo Faneite | Jefe de Adquisiciones y Servicios Generales | - | -\nItalo Patuelli Jara | Gestor de Compras | - | -\n通用 | - | esinel@esinel.cl | -"
    },
    {
        "recordId":  "recvnig2wHOkSY",
        "companyName":  "Sigdo Koppers Ingeniería y Construcción S.A. (SKIC)",
        "country":  "智利",
        "website":  "https://www.skic.com",
        "existingEmail":  "contacto@skic.com",
        "contactsCard":  "Caroline Vender | CEO / Gerente General | - | -\nMarco Guerrero | Gerente Abastecimiento y Maquinarias | - | -\nClaudio Doñez | Key Account Manager (Comercial) | - | -\n通用 | - | contacto@skic.com | -"
    },
    {
        "recordId":  "recvnilDYu6ltD",
        "companyName":  "SORIA SARL (Société de Réalisations Industrielles en Afrique)",
        "country":  "塞内加尔",
        "website":  "https://www.soria.sn",
        "existingEmail":  "soria@vincentz.fr",
        "contactsCard":  "通用 | - | soria@vincentz.fr | -\nHenri Vincentz | Directeur | - | -\nJulien Bardinal | Directeur des Opérations | - | -"
    },
    {
        "recordId":  "recvnig2wH7H2C",
        "companyName":  "Bras Distribuidora Elétrica, Hidráulica e Incêndio",
        "country":  "巴西",
        "website":  "https://www.brasdistribuidora.com.br",
        "existingEmail":  "vendas@brasdistribuidora.com.br",
        "contactsCard":  "通用 | - | vendas@brasdistribuidora.com.br | +55 11 99404-5515"
    },
    {
        "recordId":  "recvnik6IxTZtr",
        "companyName":  "ОсОО Зарде (Zarde)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://www.zarde.net/",
        "existingEmail":  "",
        "contactsCard":  "Азамат Турусбек уулу | 总经理/Director | - | +996707120050\n通用 | - | - | +996707905105"
    },
    {
        "recordId":  "recvnicJcOfdCT",
        "companyName":  "Federal Transformers and Switchgears LLC (FTS)",
        "country":  "阿曼",
        "website":  "https://fts.om",
        "existingEmail":  "info@fts.om",
        "contactsCard":  "通用 | - | info@fts.om | -"
    },
    {
        "recordId":  "recvnig2wHuU8p",
        "companyName":  "Abengoa Chile S.A.",
        "country":  "智利",
        "website":  "https://www.abengoa.cl",
        "existingEmail":  "comercialchile@abengoa.com",
        "contactsCard":  "M. Lagos | Manager, Purchasing (采购经理) | - | -\nVictor Manuel Retamal Arevalo | Especialista de Aprovisionamiento y Logística (采购与物流专员) | - | -\n通用 | - | comercialchile@abengoa.com | -\n通用 | - | info@abengoa.cl | -"
    },
    {
        "recordId":  "recvnilDYusmB5",
        "companyName":  "Africab Tanzania",
        "country":  "坦桑尼亚",
        "website":  "https://africab.co.tz",
        "existingEmail":  "sales@africab.com",
        "contactsCard":  "Taher Chunawala | 采购经理 (Manager, Procurement) | - | -\nAdnan Gondiawala | 采购执行 (Procurement Executive) | - | -\n通用 | - | sales@africab.com | +255 774 786 247"
    },
    {
        "recordId":  "recvnilDYu5OK1",
        "companyName":  "ENELCAM (Entreprise Electrique au Cameroun)",
        "country":  "喀麦隆",
        "website":  "https://enelcam.com",
        "existingEmail":  "info@enelcam.com",
        "contactsCard":  "Jean-Daniel NIAT | Directeur Général | - | -\n通用 | - | info@enelcam.com | -"
    },
    {
        "recordId":  "recvnicJcOUFCJ",
        "companyName":  "Al Taqwa United Enterprises LLC",
        "country":  "阿曼",
        "website":  "https://altaqwaoman.com",
        "existingEmail":  "sales@altaqwaoman.com",
        "contactsCard":  "通用 | - | sales@altaqwaoman.com | -\nMohammed Rafeek Al Mayar | - | - | -\nYousuf Al Taqwa | - | - | -\nHaseeb K Abdul Salam | - | - | -\nAshik Abdulla | - | - | -"
    },
    {
        "recordId":  "recvnicJcOMTuI",
        "companyName":  "Mansour Al-Mosaid Co. For Trading \u0026 Contracting (MMGroup)",
        "country":  "沙特阿拉伯",
        "website":  "https://mmco.com.sa/mmco-en/",
        "existingEmail":  "info@mmgroup.com.sa",
        "contactsCard":  "通用 | - | info@mmgroup.com.sa | -\nMohammed Shahzor | Manager, Sales \u0026 Technical Support | - | -\nFawzi Saeed | Project Director | - | -\nFawzi Nugeaty | Project Director | - | -"
    },
    {
        "recordId":  "recvnicJcOoL5y",
        "companyName":  "Shuaa Energy (SDCO - Al-Doha for Energy Systems Services Co.)",
        "country":  "约旦",
        "website":  "https://www.sdcojo.com/en",
        "existingEmail":  "info@sdcojo.com",
        "contactsCard":  "Alaa Al-Akash | CEO \u0026 Founder | - | 00962795585869\nEng. Diaa Al-Akash | Projects Manager | - | 00962779626150\nKhalid Obeidat | Operation \u0026 Development | - | +962788810988\nEng. Amani Almomani | Logistic Manager | - | +962776515288\nSara AL-Atawi | Marketing \u0026 Growth Manager | - | 00962788141151\n通用 | - | info@sdcojo.com | -"
    },
    {
        "recordId":  "recvnilDYuZZV3",
        "companyName":  "Sigma Engineering PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://www.sigmaengineeringplc.com",
        "existingEmail":  "sigmasepas@gmail.com",
        "contactsCard":  "通用 | - | sigmasepas@gmail.com | -"
    },
    {
        "recordId":  "recvnicJcOWuLU",
        "companyName":  "EECC KSA (EECC Contracting)",
        "country":  "沙特阿拉伯",
        "website":  "https://www.eecc.sa/",
        "existingEmail":  "info@eecc.sa",
        "contactsCard":  "通用 | - | info@eecc.sa | -\nMansour Mohamed | Project Manager | - | -"
    },
    {
        "recordId":  "recvnhHDSQXMKG",
        "companyName":  "THE TIMES ENERGY GROUP (LLC)",
        "country":  "乌兹别克斯坦",
        "website":  "https://thetimesenergygroup.uz/en/",
        "existingEmail":  "info@thetimesenergygroup.uz",
        "contactsCard":  "通用 | - | info@thetimesenergygroup.uz | -"
    },
    {
        "recordId":  "recvnicJcOMt19",
        "companyName":  "Advanced Energy Company (AECC) – MASCO Group",
        "country":  "沙特阿拉伯",
        "website":  "https://www.aecc.com.sa/",
        "existingEmail":  "AECC@AECC.com.sa",
        "contactsCard":  "通用 | - | AECC@AECC.com.sa | -\nHani Mesmar | General Manager | - | -\nOmar M. Algethaan | CEO | - | -"
    },
    {
        "recordId":  "recvni9FGq61GQ",
        "companyName":  "AL JAWAD SARL",
        "country":  "科特迪瓦",
        "website":  "http://www.aljawad.ci",
        "existingEmail":  "aljawad@aljawad.ci",
        "contactsCard":  "GHANDOUR Houssein | Co-Gérant | - | -\nGHANDOUR Ahmad | Co-Gérant | - | -\n通用 | - | aljawad@aljawad.ci | +2250707777745\n通用 | - | info@aljawad.ci | -"
    },
    {
        "recordId":  "recvnicJcOCocQ",
        "companyName":  "Davos for Electrical Systems \u0026 Supplies",
        "country":  "约旦",
        "website":  "https://davosjo.com",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnik6IxGLIc",
        "companyName":  "Aýdyň Gijeler H.J.",
        "country":  "土库曼斯坦",
        "website":  "https://aydyngijeler.com.tm",
        "existingEmail":  "info@aydyngijeler.com",
        "contactsCard":  "H.B. Abdurahmanov | 总经理 | - | -\n通用 | - | info@aydyngijeler.com | -"
    },
    {
        "recordId":  "recvnik6IxIhhD",
        "companyName":  "OJSC Shabakahoi Taksimoti Bark (ОАО «Шабакахои таксимоти барк»)",
        "country":  "塔吉克斯坦",
        "website":  "https://shtb.tj",
        "existingEmail":  "taqsimoti.barq@gmail.com",
        "contactsCard":  "通用 | - | taqsimoti.barq@gmail.com | -\n通用 | 杜尚别分部 | shbshd@mail.ru | -\n通用 | - | info@shtb.tj | -"
    },
    {
        "recordId":  "recvnigYEz2vjm",
        "companyName":  "MST LLC",
        "country":  "阿塞拜疆",
        "website":  "https://www.mst-az.com",
        "existingEmail":  "sales@mst-az.com",
        "contactsCard":  "通用 | - | sales@mst-az.com | -"
    },
    {
        "recordId":  "recvni9FGqrGUT",
        "companyName":  "Ezeetec Limited",
        "country":  "肯尼亚",
        "website":  "https://ezeetec.co.ke",
        "existingEmail":  "info@ezeetec.co.ke",
        "contactsCard":  "Shamir Radia | Managing Director | - | -\n通用 | - | info@ezeetec.co.ke | -"
    },
    {
        "recordId":  "recvnik6IxApS0",
        "companyName":  "Ayon Energy OJSC",
        "country":  "塔吉克斯坦",
        "website":  "https://ayonenergy.pl/",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnig2wHvCNY",
        "companyName":  "Elecnor Perú S.A.C.",
        "country":  "秘鲁",
        "website":  "https://www.elecnor.com",
        "existingEmail":  "",
        "contactsCard":  "Juan Enrique Fernández Delgado | 授权代表 (Apoderado) | - | -\nMiguel Ángel Falcon Guerrero | 授权代表 (Apoderado) | - | -\nMiguel Ángel Velasco Pérez | 授权代表 (Apoderado) | - | -"
    },
    {
        "recordId":  "recvnig2wHQDzZ",
        "companyName":  "Energía Integral Andina S.A. (EIASA)",
        "country":  "哥伦比亚",
        "website":  "https://www.eiasa.com.co",
        "existingEmail":  "comercial@eiasa.com.co",
        "contactsCard":  "通用 | - | comercial@eiasa.com.co | -\n通用(麦德林) | - | oficinamed@eiasa.com.co | -\n通用(法务) | - | juridica@eiasa.com.co | -"
    },
    {
        "recordId":  "recvnirsSUeIKs",
        "companyName":  "National Contracting Company W.L.L. (NCC / Rezayat Group)",
        "country":  "科威特",
        "website":  "https://www.rezayat.com/cluster/construction/",
        "existingEmail":  "nccltd@rezayatkwt.com",
        "contactsCard":  "通用 | - | nccltd@rezayatkwt.com | -\n通用 | Engineering \u0026 Construction Cluster | info.eccluster@rezayat.net | -\n通用 | - | operations@ncc-intap.com | -"
    },
    {
        "recordId":  "recvni9FGqZ027",
        "companyName":  "Grand Pacific Limited",
        "country":  "加纳",
        "website":  "http://grandpacificgh.com",
        "existingEmail":  "gpacific@ghanatel.com.gh",
        "contactsCard":  "Rev. John Atta Aggrey | 创始人/总经理 | - | -\n通用 | - | gpacific@ghanatel.com.gh | -\n通用 | - | gpacific@4u.com.gh | -"
    },
    {
        "recordId":  "recvnlbTJnU901",
        "companyName":  "Niger Delta Power Holding Company (NDPHC)",
        "country":  "Nigeria",
        "website":  "https://ndphc.net",
        "existingEmail":  "cpr@ndphc.net",
        "contactsCard":  "Jennifer Adighije | Managing Director/CEO | - | -\nAbdullahi Kassim | Executive Director (Generation) | - | -\nBello Babayo Bello | Executive Director (Networks) | - | -\nOlumuyiwa Kehinde | Senior Manager, Engineering Procurement | - | -\nIselewa Oluwaseyi | Procurement Engineer | - | -\n通用 | - | cpr@ndphc.net | -"
    },
    {
        "recordId":  "recvnig2wH3NCa",
        "companyName":  "Zettra Tech Development S.A. de C.V.",
        "country":  "墨西哥",
        "website":  "https://en.zettra-tech.com",
        "existingEmail":  "contacto@zettra-tech.com",
        "contactsCard":  "Máximo Marín | Director de Desarrollo de Negocios | - | -\nJulian E. Rodriguez Higareda | Director de Operaciones | - | -\n通用 | - | contacto@zettra-tech.com | -\n通用 | - | ventas@zettra-tech.com | -"
    },
    {
        "recordId":  "recvnicuhLrjcR",
        "companyName":  "ProElectric Projects (P) Limited",
        "country":  "印度",
        "website":  "https://proelectric.in",
        "existingEmail":  "sales@proelectric.in",
        "contactsCard":  "Arvind Gupta | Director/Team Leader | - | -\n通用 | - | sales@proelectric.in | -"
    },
    {
        "recordId":  "recvnilDYugQPP",
        "companyName":  "Electra Technologie",
        "country":  "喀麦隆",
        "website":  "https://electratechnologie.com",
        "existingEmail":  "contact@electratechnologie.com",
        "contactsCard":  "通用 | - | contact@electratechnologie.com | -"
    },
    {
        "recordId":  "recvnigYEzelAO",
        "companyName":  "Electro Service (Electroservice.ge)",
        "country":  "格鲁吉亚",
        "website":  "https://electroservice.ge",
        "existingEmail":  "info@electroservice.com.ge",
        "contactsCard":  "通用 | - | info@electroservice.com.ge | -"
    },
    {
        "recordId":  "recvni8IRJhNvY",
        "companyName":  "Italthai Engineering Company Limited (ITE)",
        "country":  "泰国",
        "website":  "https://www.italthaiengineering.com/en/",
        "existingEmail":  "info@italthaiengineering.com",
        "contactsCard":  "Sittikorn Yuwawat | Senior VP, Procurement | - | -\nFonthip Siriphan | Manager, Procurement | - | -\n通用 | - | info@italthaiengineering.com | -"
    },
    {
        "recordId":  "recvnilDYufUyW",
        "companyName":  "Bernabé Sénégal",
        "country":  "塞内加尔",
        "website":  "https://www.bernabe.sn | https://www.bernabeafrique.com",
        "existingEmail":  "info.sg@bernabeafrique.com",
        "contactsCard":  "Julien BRUNO | Directeur Général | - | -\n通用 | - | info.sg@bernabeafrique.com | -"
    },
    {
        "recordId":  "recvnig2wHhVKZ",
        "companyName":  "EPC Ingeniería en Proyectos SAC",
        "country":  "秘鲁",
        "website":  "https://epc.pe",
        "existingEmail":  "ventas@epc.net.pe",
        "contactsCard":  "Edwin Palacios Champi | 总经理 (Gerente General) | - | -\n通用 | - | ventas@epc.net.pe | -"
    },
    {
        "recordId":  "recvnig2wH94ru",
        "companyName":  "RHONA S.A.",
        "country":  "智利",
        "website":  "https://rhona.cl",
        "existingEmail":  "ventasweb@rhona.cl",
        "contactsCard":  "通用 | 网络销售 | ventasweb@rhona.cl | +56953191849\n通用 | 总部（Viña del Mar） | info@rhona.cl | -\n通用 | 圣地亚哥分部 | santiago@rhona.cl | -\n通用 | 圣地亚哥Panamericana | panamericana@rhona.cl | -\n通用 | 康塞普西翁分部 | concepcion@rhona.cl | -\n通用 | 安托法加斯塔分部 | antofagasta@rhona.cl | -\n通用 | 蒙特港分部 | puertomontt@rhona.cl | -"
    },
    {
        "recordId":  "recvnkMsuiSLf9",
        "companyName":  "Mainstream Energy Solutions Ltd",
        "country":  "尼日利亚",
        "website":  "https://mainstream.com.ng",
        "existingEmail":  "info@mainstream.com.ng",
        "contactsCard":  "Engr. Lamu Audu | MD/CEO | - | -\n通用 | - | info@mainstream.com.ng | -"
    },
    {
        "recordId":  "recvnicuhL0BYb",
        "companyName":  "Reverie Power \u0026 Automation Engineering Ltd.",
        "country":  "孟加拉国",
        "website":  "https://www.reverie-bd.com",
        "existingEmail":  "info@reverie-bd.com",
        "contactsCard":  "通用 | - | info@reverie-bd.com | -\n通用 | - | automation@reverie-bd.com | -\nMd. Ariful Hoque Shuhan | Chairman | - | -\nA B Shiddik | Managing Director | - | -\nMd. Jahangir Al Jilani | Vice Chairman | - | -\nS M Faysal | Deputy Managing Director | - | -\nAbdur Rahman | Director | - | -\nMustazab Hossain | Director | - | -\nZunaid Mahfuz | Director Overseas Business | - | -"
    },
    {
        "recordId":  "recvni9FGq9vyX",
        "companyName":  "Electro Panga – Comercialização de Material Eléctrico, Lda.",
        "country":  "安哥拉",
        "website":  "https://electropanga.com",
        "existingEmail":  "km38@electropanga.com",
        "contactsCard":  "João Natal | CEO | - | -\nRita Azedo | Direcção Administrativa e Financeira | - | -\n通用 | - | km38@electropanga.com | -\n通用 | - | prenda@electropanga.com | -\n通用 | - | benfica@electropanga.com | -\n通用 | - | zango@electropanga.com | -\n通用 | - | estalagem@electropanga.com | -"
    },
    {
        "recordId":  "recvnilDYuGVcQ",
        "companyName":  "B AND S ENGINEERING PLC (Base PLC)",
        "country":  "埃塞俄比亚",
        "website":  "www.basengplc.com",
        "existingEmail":  "bekele.sime@basengplc.com",
        "contactsCard":  "通用 | - | bekele.sime@basengplc.com | -"
    },
    {
        "recordId":  "recvnig2wHeJXE",
        "companyName":  "EDEMTEC, S.A. de C.V.",
        "country":  "墨西哥",
        "website":  "https://www.edemtec.mx",
        "existingEmail":  "edemtec@edemtec.com.mx",
        "contactsCard":  "通用 | - | edemtec@edemtec.com.mx | -\nGonzalo Hernando Henao González | Director General | - | -\nJorge Hernán Ospina Ochoa | Administration \u0026 Finance Director | - | -"
    },
    {
        "recordId":  "recvnicuhL23G9",
        "companyName":  "LTL Holdings Limited (LTL Transformers)",
        "country":  "斯里兰卡",
        "website":  "https://www.ltlt.lk/",
        "existingEmail":  "sales@ltl.lk",
        "contactsCard":  "通用 | - | sales@ltl.lk | -\n通用 | - | transformers@ltl.lk | -\n通用 | - | info@ltl.lk | -\nMr. Nuhuman Marikkar | CEO / Executive Director (LTL Holdings) | - | -\nMr. Ravindra Pitigalage | Deputy CEO / Executive Director | - | -\nMr. H D Chaminda | CTO / CEO of LTL Transformers | - | -"
    },
    {
        "recordId":  "recvni8IRJmBWB",
        "companyName":  "PT. Bintang Energi Sejati",
        "country":  "印度尼西亚",
        "website":  "https://www.bintangenergisejati.com",
        "existingEmail":  "cs@bintangenergisejati.com",
        "contactsCard":  "通用 | - | cs@bintangenergisejati.com | +62 813 1933249\n通用 | - | bintangenergi.bes@gmail.com | -"
    },
    {
        "recordId":  "recvnirsSUsEoT",
        "companyName":  "Doha Cables (El Sewedy Cables Qatar)",
        "country":  "卡塔尔",
        "website":  "https://www.dohacables.com",
        "existingEmail":  "info@dohacables.com",
        "contactsCard":  "通用 | - | info@dohacables.com | -"
    },
    {
        "recordId":  "recvni9FGqx38B",
        "companyName":  "CENELEC MAROC",
        "country":  "摩洛哥",
        "website":  "https://cenelec.ma",
        "existingEmail":  "contact@cenelec.ma",
        "contactsCard":  "通用 | - | contact@cenelec.ma | -\n通用 | - | cenelec@menara.ma | -\nChakib MOUMNI | 总经理 | - | -\nFaouzi LAZRAK | 总经理 | - | -"
    },
    {
        "recordId":  "recvni8IRJh3Lb",
        "companyName":  "PT Maju Jaya Prima Perkasa",
        "country":  "印度尼西亚",
        "website":  "https://en.trafomajujaya.com",
        "existingEmail":  "majujayaprima@gmail.com",
        "contactsCard":  "通用 | - | majujayaprima@gmail.com | -\n通用 | - | majujayaprima2@gmail.com | -\n通用 | - | - | +6282122448000\n通用 | - | - | +6281932448000"
    },
    {
        "recordId":  "recvni8IRJsnOO",
        "companyName":  "Song Da Corporation JSC",
        "country":  "越南",
        "website":  "http://www.songda.vn",
        "existingEmail":  "banbientap@songda.vn",
        "contactsCard":  "Tran Anh Duc | CEO/总经理 | - | -\nTran Van Tuan | 董事长 | - | -\n通用 | - | banbientap@songda.vn | -"
    },
    {
        "recordId":  "recvninCcw8sCO",
        "companyName":  "Energy Control \u0026 Supply, Inc.",
        "country":  "巴拿马",
        "website":  "https://econtrolpty.com",
        "existingEmail":  "ventas@econtrolpty.com",
        "contactsCard":  "通用 | - | ventas@econtrolpty.com | -"
    },
    {
        "recordId":  "recvnik6IxnmAN",
        "companyName":  "TBEA Co., Ltd. (特变电工股份有限公司)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://en.tbea.com",
        "existingEmail":  "tbeaoffice@tbea.com",
        "contactsCard":  "通用 | - | tbeaoffice@tbea.com | -"
    },
    {
        "recordId":  "recvnig2wHjn4c",
        "companyName":  "Sonepar Colombia",
        "country":  "哥伦比亚",
        "website":  "https://sonepar.co",
        "existingEmail":  "-",
        "contactsCard":  "通用 | - | contacto@sonepar.co | -"
    },
    {
        "recordId":  "recvni8IRJHdyM",
        "companyName":  "TAMCO Switchgear (Malaysia) Sdn Bhd",
        "country":  "马来西亚",
        "website":  "https://www.tamco.com.my",
        "existingEmail":  "sales@tamco.com.my",
        "contactsCard":  "通用 | - | tamco@tamco.com.my | -\n通用销售 | - | sales@tamco.com.my | -\n通用服务 | - | service@tamco.com.my | +60126046820"
    },
    {
        "recordId":  "recvninCcwIfw8",
        "companyName":  "ARTAX Ingeniería Eléctrica y Construcciones S.R.L.",
        "country":  "玻利维亚",
        "website":  "https://www.artax.com.bo",
        "existingEmail":  "info@artax.com.bo",
        "contactsCard":  "通用 | - | info@artax.com.bo | -"
    },
    {
        "recordId":  "recvni9FGqF2PM",
        "companyName":  "Power Controls Ltd",
        "country":  "肯尼亚",
        "website":  "https://www.powercontrolsltd.com",
        "existingEmail":  "sales@powercontrols.co.ke",
        "contactsCard":  "Nischal Gajjar | MD（总经理） | - | -\n通用 | - | sales@powercontrols.co.ke | +254728224000"
    },
    {
        "recordId":  "recvni8IRJW9XG",
        "companyName":  "Vietnam Electrical Equipment Trading and Distribution Corporation (VETD)",
        "country":  "越南",
        "website":  "https://vetd.com.vn",
        "existingEmail":  "info@vetd.com.vn",
        "contactsCard":  "通用 | - | info@vetd.com.vn | -"
    },
    {
        "recordId":  "recvnig2wHwNsh",
        "companyName":  "JASATEC Perú S.A.C.",
        "country":  "秘鲁",
        "website":  "https://www.jasatecperu.com",
        "existingEmail":  "ventas@jasatecperu.com",
        "contactsCard":  "Jose Solano Guevara | Gerente General | - | -\nGilmar Solano | Gerente de Administración y Finanzas | - | -\nJuan José Leiva Bravo | Ingeniero de Licitaciones | - | -\n通用 | - | ventas@jasatecperu.com | -"
    },
    {
        "recordId":  "recvnicJcOdPQe",
        "companyName":  "Al-Sharif Group \u0026 KEC Ltd. Co. (ASKEC)",
        "country":  "沙特阿拉伯",
        "website":  "https://alsharifkec.com",
        "existingEmail":  "info@alsharifkec.com",
        "contactsCard":  "通用 | - | info@alsharifkec.com | -\nOmar Al-Nasser | Chairman | - | -\nSudeep Sharma | Country Manager | - | -"
    },
    {
        "recordId":  "recvnik6IxzzDP",
        "companyName":  "ОсОО «Кыргызский Трансформаторный Завод» (КТЗ)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://ktz.kg",
        "existingEmail":  "ktz2022.kg@mail.com",
        "contactsCard":  "通用 | - | ktz2022.kg@mail.com | +996775160402"
    },
    {
        "recordId":  "recvninCcwKMFi",
        "companyName":  "CEYM Compañía Eléctrica y Mecánica S.A.",
        "country":  "厄瓜多尔",
        "website":  "https://ceymglobal.com",
        "existingEmail":  "ceymsa@ceymglobal.com",
        "contactsCard":  "通用 | - | ceymsa@ceymglobal.com | -\n通用(哥伦比亚办公室) | - | ceymco@ceymglobal.com | -"
    },
    {
        "recordId":  "recvni9FGqBwAD",
        "companyName":  "MATRELEC SARL",
        "country":  "摩洛哥",
        "website":  "https://matrelec.ma",
        "existingEmail":  "matrelec@matrelec.ma",
        "contactsCard":  "M. Lhoucine LEBGHOUGH | 总经理 | - | -\nM. Mohamed EL YOUSSEFI | 商务总监 | - | -\n通用 | - | matrelec@matrelec.ma | +212 602002021"
    },
    {
        "recordId":  "recvnik6IxFXL5",
        "companyName":  "Schneider Electric Tajikistan",
        "country":  "塔吉克斯坦",
        "website":  "https://www.se.com/ww/en/",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnirsSUSI0R",
        "companyName":  "EGEI (Entreprise Générale d\u0027Électricité Industrielle)",
        "country":  "阿尔及利亚",
        "website":  "https://egei.dz",
        "existingEmail":  "info@egei.dz",
        "contactsCard":  "通用 | - | info@egei.dz | -\n通用 | - | commercial@egei.dz | -"
    },
    {
        "recordId":  "recvnik6IxbcQc",
        "companyName":  "TajikTransGaz OJSC",
        "country":  "塔吉克斯坦",
        "website":  "http://www.tajiktransgas.tj",
        "existingEmail":  "elrp.tajikgas@gmail.com",
        "contactsCard":  "通用 | - | elrp.tajikgas@gmail.com | -"
    },
    {
        "recordId":  "recvnicuhLIzDA",
        "companyName":  "MegaStar Bangladesh Ltd.",
        "country":  "孟加拉国",
        "website":  "https://www.megastar.com.bd",
        "existingEmail":  "info@megastar.com.bd",
        "contactsCard":  "Mohammad Mahmudul Hasan Choudhury | Deputy Manager | - | -\nAbdus Salam | Account Executive | - | -\n通用 | - | info@megastar.com.bd | -\n通用 | - | megastargroupbd@gmail.com | -"
    },
    {
        "recordId":  "recvni9FGqVNE1",
        "companyName":  "ANGOTRAFO - Empresa de Construção e Electricidade",
        "country":  "安哥拉",
        "website":  "http://www.angotrafo.com",
        "existingEmail":  "angotrafo@angotrafo.com",
        "contactsCard":  "通用 | - | angotrafo@angotrafo.com | -"
    },
    {
        "recordId":  "recvnigYEzjFPS",
        "companyName":  "ISS Electrical \u0026 Automation",
        "country":  "阿塞拜疆",
        "website":  "https://www.iss-az.com",
        "existingEmail":  "info@iss-az.com",
        "contactsCard":  "Furkan Aşık | General Coordinator / Director | - | -\nRauf Alagezov | 采购与物流经理 | - | -\n通用 | - | info@iss-az.com | -\n通用 | - | support@iss-az.com | -"
    },
    {
        "recordId":  "recvni9FGqC22B",
        "companyName":  "Phoenix Technologie \u0026 Services",
        "country":  "科特迪瓦",
        "website":  "https://www.phoenix.ci",
        "existingEmail":  "info@phoenix.ci",
        "contactsCard":  "通用 | - | info@phoenix.ci | -"
    },
    {
        "recordId":  "recvnik6Ixc9PE",
        "companyName":  "Eyyam Group",
        "country":  "土库曼斯坦",
        "website":  "https://eyyamgroup.com",
        "existingEmail":  "info@eyyamgroup.com",
        "contactsCard":  "Tachev Arslan | Trade Department Manager | - | +993 64 21-36-38\nY. Murad Hojayev | Founding Director | - | -\nNazar Mammet | Manager, Production | - | -\nDovlet Annayev | Manager, Trade Marketing | - | -\n通用 | - | info@eyyamgroup.com | -"
    },
    {
        "recordId":  "recvnicJcO63jV",
        "companyName":  "Petromeen Engineering Design, Trading \u0026 General Contracting LLC",
        "country":  "伊拉克",
        "website":  "https://www.petromeen.com/",
        "existingEmail":  "info@petromeen.com",
        "contactsCard":  "通用 | - | info@petromeen.com | -\nWaleed Ameen | Managing Director | - | -\nMohammed Alhaideri | - | - | -"
    },
    {
        "recordId":  "recvni9FGqbT95",
        "companyName":  "BESCAT GROUP",
        "country":  "科特迪瓦",
        "website":  "https://bescatgroup.com",
        "existingEmail":  "contact@bescatgroup.com",
        "contactsCard":  "Orphée FANOU | Directeur BESCAT CI | - | -\n通用 | - | bescat.ci@gmail.com | -\n通用 | - | contact@bescatgroup.com | -"
    },
    {
        "recordId":  "recvni9FGqxPFW",
        "companyName":  "SOFA Maroc (Société de Fourniture d\u0027Appareillage)",
        "country":  "摩洛哥",
        "website":  "https://sofamaroc.com",
        "existingEmail":  "sofa@sofamaroc.com",
        "contactsCard":  "通用 | - | sofa@sofamaroc.com | -\nOumaima D. | Procurement \u0026 Purchasing Officer | - | -\nSaid Lahabi | Directeur SOFA CÂBLAGE | - | -"
    },
    {
        "recordId":  "recvnirsSUQMnR",
        "companyName":  "ETSOUMAM SARL (Entreprise des Travaux Soumam)",
        "country":  "阿尔及利亚",
        "website":  "http://www.etsoumam.com",
        "existingEmail":  "guemache@etsoumam.com",
        "contactsCard":  "通用 | - | guemache@etsoumam.com | -\n通用 | - | semghouni@etsoumam.com | -\n通用 | - | ourbiah@etsoumam.com | -\n通用 | - | aksouh@etsoumam.com | -\n通用 | - | tafer@etsoumam.com | -"
    },
    {
        "recordId":  "recvnik6IxySy4",
        "companyName":  "ОАО «ТГЭМ» (OJSC Tojikgidroelectromontaj / TGEM)",
        "country":  "塔吉克斯坦",
        "website":  "https://tgem.tj",
        "existingEmail":  "info@tgem.tj",
        "contactsCard":  "通用 | - | info@tgem.tj | -"
    },
    {
        "recordId":  "recvni9FGqqso9",
        "companyName":  "South Delta Grupo",
        "country":  "安哥拉",
        "website":  "https://southdeltagroup.com",
        "existingEmail":  "info@southdeltagrupo.com",
        "contactsCard":  "通用 | - | info@southdeltagrupo.com | +244 944 700 701"
    },
    {
        "recordId":  "recvnig2wHXh4a",
        "companyName":  "INEL – Ingeniería Eléctrica",
        "country":  "智利",
        "website":  "https://www.inel.cl",
        "existingEmail":  "contacto@inel.cl",
        "contactsCard":  "Enrique Inostroza | Gerente | - | -\n通用 | - | contacto@inel.cl | -"
    },
    {
        "recordId":  "recvninCcwF8iM",
        "companyName":  "Faraday SA",
        "country":  "阿根廷",
        "website":  "http://faradaysa.com.ar/",
        "existingEmail":  "info@faradaysa.com.ar",
        "contactsCard":  "Florencia Lafroscia | Gerente Adm y Finanzas | - | -\nJorge Buonarcorso | Gerente Técnico Comercial | - | -\n通用 | - | info@faradaysa.com.ar | -"
    },
    {
        "recordId":  "recvni8IRJ80fM",
        "companyName":  "Power Engineering Consulting Joint Stock Company 1 (PECC1 / EVNPECC1)",
        "country":  "越南",
        "website":  "https://www.pecc1.com.vn",
        "existingEmail":  "contact@pecc1.com.vn",
        "contactsCard":  "通用 | - | contact@pecc1.com.vn | -"
    },
    {
        "recordId":  "recvni9FGq8YMw",
        "companyName":  "Empower Installation Contractors Limited",
        "country":  "肯尼亚",
        "website":  "https://www.eic.co.ke",
        "existingEmail":  "info@eic.co.ke",
        "contactsCard":  "Eng Steven Kigera | CEO / Head of Electrical Services | - | -\nEng George Muckoya | Project Manager / Head of Power T\u0026D | - | -\nPeter Mbugua | Safety and Support Specialist | - | -\nWilson Kamau | Head of Design | - | -\n通用 | - | info@eic.co.ke | -"
    },
    {
        "recordId":  "recvni8IRJqXGN",
        "companyName":  "PT Barata Indonesia (Persero)",
        "country":  "印度尼西亚",
        "website":  "https://www.barata.id/en/",
        "existingEmail":  "info@barata.id",
        "contactsCard":  "通用 | - | info@barata.id | -\n通用 | - | pemasaranindustribarata@gmail.com | -\nFathul Muin | Procurement | - | -\nDany Sofyan | Senior Procurement Engineer | - | -\nGilang Surya | Staff Procurement | - | -"
    },
    {
        "recordId":  "recvnirsSULvYL",
        "companyName":  "Electric-DZ (CASA Internationale)",
        "country":  "阿尔及利亚",
        "website":  "https://www.electric-dz.com",
        "existingEmail":  "contact@electric-dz.com",
        "contactsCard":  "通用 | - | contact@electric-dz.com | -\nMr A.Can | - | - | -\nMr K.Oussama | - | - | -\nMme M.Hayet | - | - | -\nMr M.Samy | - | - | -\nMr K.Mohamed | - | - | -\nMme B.Fatiha | - | - | -"
    },
    {
        "recordId":  "recvnig2wHatrE",
        "companyName":  "SAINGE SAS",
        "country":  "哥伦比亚",
        "website":  "https://sainge.co/",
        "existingEmail":  "gerencia.proyectos@sainge.co",
        "contactsCard":  "通用 | - | gerencia@sainge.co | -\n通用 | 项目管理 | gerencia.proyectos@sainge.co | -"
    },
    {
        "recordId":  "recvnhHDSQWJ79",
        "companyName":  "Engineering Procurement Services (EPS Ltd)",
        "country":  "哈萨克斯坦",
        "website":  "https://eps-ltd.kz",
        "existingEmail":  "info@eps-ltd.kz",
        "contactsCard":  "通用 | - | info@eps-ltd.kz | -"
    },
    {
        "recordId":  "recvni8IRJkYmr",
        "companyName":  "AMBC Transmission Sdn. Bhd.",
        "country":  "马来西亚",
        "website":  "https://ambctransmission.com",
        "existingEmail":  "ambct@swisresources.com",
        "contactsCard":  "通用 | - | ambct@swisresources.com | -"
    },
    {
        "recordId":  "recvnlbTJn9fst",
        "companyName":  "Mainstream Energy Solutions Limited (MESL)",
        "country":  "尼日利亚",
        "website":  "https://mainstream.com.ng/",
        "existingEmail":  "info@mainstream.com.ng",
        "contactsCard":  "Engr. Lamu Audu | 总经理/CEO | - | -\nSiraj Abdullahi | 执行董事 | - | -\nAtinuke Taiwo | 执行董事 | - | -\nUsman Muhammad Umar | 执行董事（企业服务） | - | -\nCleber Romao | 首席技术官 | - | -\nIbrahim Dan Shuaib | 投资总经理 | - | -\n通用 | - | info@mainstream.com.ng | -"
    },
    {
        "recordId":  "recvnirsSUnog0",
        "companyName":  "Al Shomoos Electro-Mechanical Contracting",
        "country":  "巴林",
        "website":  "https://alshomoos.com",
        "existingEmail":  "info@alshomoos.com",
        "contactsCard":  "通用 | - | info@alshomoos.com | -\nVirendra Pal | Operations Manager | - | -"
    },
    {
        "recordId":  "recvnirsSUcGF9",
        "companyName":  "Al Qayam Electrical Equipments W.L.L.",
        "country":  "巴林",
        "website":  "https://www.alqayamelectric.com",
        "existingEmail":  "alqayamelectric@gmail.com",
        "contactsCard":  "通用 | - | alqayamelectric@gmail.com | -"
    },
    {
        "recordId":  "recvnicuhLIrSJ",
        "companyName":  "National Engineering Services Pakistan (NESPAK)",
        "country":  "巴基斯坦",
        "website":  "https://nespak.com.pk",
        "existingEmail":  "info@nespak.com.pk",
        "contactsCard":  "通用 | - | info@nespak.com.pk | -\n通用(伊斯兰堡) | - | islamabad@nespak.com.pk | -\n通用(卡拉奇) | - | karachi@nespak.com.pk | -\n通用(白沙瓦) | - | peshawar@nespak.com.pk | -\n通用(奎达) | - | roquetta@nespak.com.pk | -"
    },
    {
        "recordId":  "recvnig2wHb6YQ",
        "companyName":  "IMPS SA de CV",
        "country":  "墨西哥",
        "website":  "https://www.imps.com.mx",
        "existingEmail":  "contacto@imps.com.mx",
        "contactsCard":  "通用 | - | contacto@imps.com.mx | -\n通用 | - | imop@prodigy.com.mx | -"
    },
    {
        "recordId":  "recvnicJcOfuQR",
        "companyName":  "Abdulla Al Madani Trading Company LLC (AAMTC)",
        "country":  "阿联酋",
        "website":  "http://www.aamtc.ae",
        "existingEmail":  "aamtc@eim.ae",
        "contactsCard":  "通用 | - | aamtc@eim.ae | -"
    },
    {
        "recordId":  "recvnhxt0ziJY6",
        "companyName":  "Chris-Ejik Group",
        "country":  "尼日利亚",
        "website":  "https://www.chrisejik.com",
        "existingEmail":  "info@chrisejik.com",
        "contactsCard":  "Chisom Ezeizunwanne | Procurement Specialist | - | -\nConfidence Udoh | Sales Admin Officer | - | -\nLaide Lawal | Head of Accounts | - | -\nPaul Ahmed | Maintenance Manager | - | -\n通用 | - | info@chrisejik.com | -"
    },
    {
        "recordId":  "recvnilDYu8Npt",
        "companyName":  "HPV Electrical Company Limited",
        "country":  "坦桑尼亚",
        "website":  "https://hpvelectrical.co.tz",
        "existingEmail":  "admin@hpvelectrical.co.tz",
        "contactsCard":  "Mikidadi Dotto | Technical Director | - | -\n通用 | - | admin@hpvelectrical.co.tz | -"
    },
    {
        "recordId":  "recvnicJcOTODc",
        "companyName":  "Power Connect Electro-Mechanical Contracting Co.",
        "country":  "阿联酋",
        "website":  "https://www.powercon.ae",
        "existingEmail":  "info@powercon.ae",
        "contactsCard":  "通用 | - | info@powercon.ae | -"
    },
    {
        "recordId":  "recvnigYEzad6E",
        "companyName":  "Energony JSC (სს ენერგონი)",
        "country":  "格鲁吉亚",
        "website":  "https://energony.ge",
        "existingEmail":  "info@energony.ge",
        "contactsCard":  "Ninutsa Khujadze | Purchase Manager | - | -\nBeka Tsuladze | Chief Commercial Officer | - | -\nVakhtang Kelbakiani | Technical Director | - | -\nLevan Lashkarava | Chief Technical Officer | - | -\n通用 | - | info@energony.ge | -"
    },
    {
        "recordId":  "recvnhxt0zfaEv",
        "companyName":  "Etco Nigeria",
        "country":  "尼日利亚",
        "website":  "https://www.etco-nigeria.com",
        "existingEmail":  "etco_office@etco-nigeria.com",
        "contactsCard":  "通用 | - | etco_office@etco-nigeria.com | -"
    },
    {
        "recordId":  "recvnirsSUIidu",
        "companyName":  "BINAMA SARL",
        "country":  "阿尔及利亚",
        "website":  "https://binama.dz",
        "existingEmail":  "contact@binama.dz",
        "contactsCard":  "通用 | - | contact@binama.dz | -"
    },
    {
        "recordId":  "recvni9FGqUNuH",
        "companyName":  "Electro Force",
        "country":  "安哥拉",
        "website":  "https://www.electroforce.co.ao",
        "existingEmail":  "electroforce@electroforce.gcc.co.ao",
        "contactsCard":  "通用 | - | electroforce@electroforce.gcc.co.ao | -"
    },
    {
        "recordId":  "recvnicJcOZEun",
        "companyName":  "Ishraq Energy",
        "country":  "约旦",
        "website":  "https://ishraqenergy.com",
        "existingEmail":  "info@ishraqenergy.com",
        "contactsCard":  "通用 | - | info@ishraqenergy.com | -\nHilmi Shami | CEO | - | -\nMohammad Alhaj | Renewable Energy Team Leader / Sales Manager | - | -\nSumayah Al-qudah | Technical and Tender Manager | - | -"
    },
    {
        "recordId":  "recvnig2wHr72E",
        "companyName":  "Promelsa (Promotores Eléctricos S.A.)",
        "country":  "秘鲁",
        "website":  "https://www.promelsa.com.pe",
        "existingEmail":  "ventas@promelsa.com.pe",
        "contactsCard":  "Fredy Rosas Ruiz | CEO/总经理 | - | -\n通用 | - | ventas@promelsa.com.pe | -\n通用 | - | atencionalcliente@promelsa.com.pe | -\n通用 | WhatsApp | - | +51933802190"
    },
    {
        "recordId":  "recvni9FGqSVry",
        "companyName":  "Costwise Electricals Limited",
        "country":  "肯尼亚",
        "website":  "https://costwise-electricals.co.ke",
        "existingEmail":  "info@costwise-electricals.co.ke",
        "contactsCard":  "通用 | - | info@costwise-electricals.co.ke | +254758144194"
    },
    {
        "recordId":  "recvnilDYue0bT",
        "companyName":  "ELsewedy Electric Zambia Ltd (EEZL)",
        "country":  "赞比亚",
        "website":  "https://elsewedyelectric.com",
        "existingEmail":  "Zambia-transformers@elsewedy.com",
        "contactsCard":  "John Mwanza | Chief Financial Officer | - | -\n通用 | - | Zambia-transformers@elsewedy.com | -"
    },
    {
        "recordId":  "recvni8IRJlkZO",
        "companyName":  "Ecotrafo Energy Sdn. Bhd.",
        "country":  "马来西亚",
        "website":  "https://ecotrafo.com.my",
        "existingEmail":  "info@ecotrafo.com.my",
        "contactsCard":  "通用 | - | info@ecotrafo.com.my | -"
    },
    {
        "recordId":  "recvnig2wHa2H3",
        "companyName":  "SEPSA – Sistemas Eléctricos de Potencia, S.A. de C.V.",
        "country":  "墨西哥",
        "website":  "https://sepsa.com.mx",
        "existingEmail":  "ventas@sepsa.com.mx",
        "contactsCard":  "通用 | - | ventas@sepsa.com.mx | -"
    },
    {
        "recordId":  "recvnigYEzAzIO",
        "companyName":  "Bakelektro OJSC",
        "country":  "阿塞拜疆",
        "website":  "https://www.bakelektro.az",
        "existingEmail":  "office@bakelektro.az",
        "contactsCard":  "通用 | - | office@bakelektro.az | -"
    },
    {
        "recordId":  "recvni9FGqZ7Bx",
        "companyName":  "ENROTEC",
        "country":  "摩洛哥",
        "website":  "https://enrotec.ma",
        "existingEmail":  "contact@enrotec.africa",
        "contactsCard":  "通用 | - | contact@enrotec.africa | +212 664 15 34 45"
    },
    {
        "recordId":  "recvnicJcOrfgP",
        "companyName":  "The International Electrical Products Company (TIEPCO)",
        "country":  "沙特阿拉伯",
        "website":  "https://www.tiepco.com",
        "existingEmail":  "sales_team@tiepco.com",
        "contactsCard":  "通用 | - | sales_team@tiepco.com | -\nHussein Abdellatif | CEO | - | -\nMahgoub Gasim | Manager, Supply Chain | - | -"
    },
    {
        "recordId":  "recvnirsSUtdlS",
        "companyName":  "Plastelec Algérie",
        "country":  "阿尔及利亚",
        "website":  "https://www.plastelec-dz.com",
        "existingEmail":  "contact@plastelec-dz.com",
        "contactsCard":  "通用 | - | contact@plastelec-dz.com | -"
    },
    {
        "recordId":  "recvni8IRJ05eK",
        "companyName":  "A Plus Power Solution Corporation (APSC)",
        "country":  "菲律宾",
        "website":  "https://www.apluspowersolution.com",
        "existingEmail":  "sales@a-pluspower.com",
        "contactsCard":  "通用 | - | sales@a-pluspower.com | -"
    },
    {
        "recordId":  "recvnilDYuZMGY",
        "companyName":  "AZURTECH",
        "country":  "塞内加尔",
        "website":  "https://azurtech.sn",
        "existingEmail":  "commercial@azurtech.org",
        "contactsCard":  "通用 | - | commercial@azurtech.org | -\n通用 | - | azurtech@azurtech.org | -\n通用 | - | commercial@azurtech.com | -"
    },
    {
        "recordId":  "recvnilDYuwqih",
        "companyName":  "Everwell Cameroon Cables and Engineering SA",
        "country":  "喀麦隆",
        "website":  "http://everwell-engineering.com",
        "existingEmail":  "info@everwell-engineering.com",
        "contactsCard":  "通用 | - | info@everwell-engineering.com | -\n张凤龙 (FengLong ZHANG) | CEO | - | -\n王晓飞 (XiaoFei WANG) | Deputy CEO | - | -"
    },
    {
        "recordId":  "recvnig2wHGAhh",
        "companyName":  "Amar Colombia SAS",
        "country":  "哥伦比亚",
        "website":  "https://www.amarcolombia.com",
        "existingEmail":  "info@amarcolombia.com",
        "contactsCard":  "Nubia Hernández Ortíz | Gerente General | - | -\nCarol Pacheco Diaz | Asistente Gerencial | - | -\nJessica Sanabria | Asesora Comercial | - | -\n通用 | - | info@amarcolombia.com | +57 3124751389"
    },
    {
        "recordId":  "recvni8IRJaKc2",
        "companyName":  "SAHABHANT ELECTRIC CO.,LTD.",
        "country":  "泰国",
        "website":  "https://www.sahabhant.com",
        "existingEmail":  "sale@sahabhant.com",
        "contactsCard":  "通用 | - | sale@sahabhant.com | -"
    },
    {
        "recordId":  "recvnicJcOkFno",
        "companyName":  "Delta East Limited",
        "country":  "伊拉克",
        "website":  "https://delta-east.com",
        "existingEmail":  "info@delta-east.com",
        "contactsCard":  "通用 | - | info@delta-east.com | -\n通用 | - | jobs@delta-east.com | -"
    },
    {
        "recordId":  "recvnik6IxVfqp",
        "companyName":  "Galax Limited (官方代表 R.I.D. GmbH)",
        "country":  "吉尔吉斯斯坦",
        "website":  "www.rid.kg",
        "existingEmail":  "galax.energy@gmail.com",
        "contactsCard":  "通用 | - | galax.energy@gmail.com | -"
    },
    {
        "recordId":  "recvnirsSU7Gd9",
        "companyName":  "Abdulrahman Ali Al Saad Power Projects Co. W.L.L (APP)",
        "country":  "巴林",
        "website":  "https://alsaadprojects.com",
        "existingEmail":  "info@alsaadprojects.com",
        "contactsCard":  "Ali Abdulrahman Ali Alsaad | Managing Director | - | -\nIsmahan Abdulrahman Al Saad | General Manager | - | -\nWilson Mathew | Director | - | -\nAjosh Kumar | Director | - | -\nJamsheer Nottanalungal | Manager - Commercial and Engineering | - | -\n通用 | - | info@alsaadprojects.com | -"
    },
    {
        "recordId":  "recvninCcwMdNF",
        "companyName":  "ConteC (Consultores Electrotécnicos S.A.)",
        "country":  "巴拿马",
        "website":  "https://www.contecpanama.com",
        "existingEmail":  "ventas@contecpma.com",
        "contactsCard":  "Miguel Angel Collado Russo | 创始合伙人/总裁 | - | -\n通用 | - | ventas@contecpma.com | +507 6747-2897"
    },
    {
        "recordId":  "recvni8IRJO4ka",
        "companyName":  "Tectra Sdn Bhd",
        "country":  "马来西亚",
        "website":  "https://www.tectra.com.my",
        "existingEmail":  "sales@tectra.com.my",
        "contactsCard":  "通用 | - | sales@tectra.com.my | -"
    },
    {
        "recordId":  "recvnicJcO1TyG",
        "companyName":  "Iraq Gates Contracting Company (IGCC)",
        "country":  "伊拉克",
        "website":  "https://www.igccgroup.co",
        "existingEmail":  "info@igccgroup.com",
        "contactsCard":  "Hussein Ali | CEO | - | -\nHaider AlMesaody | Commercial Manager | - | -\nRawand Faris | Procurement Supply Chain Manager | - | -\nHussain Ghazali | Projects Manager | - | -\n通用 | - | info@igccgroup.com | -"
    },
    {
        "recordId":  "recvnicuhLRXC0",
        "companyName":  "SENOK Trade Combine (Pvt) Ltd – SENOK Energy",
        "country":  "斯里兰卡",
        "website":  "https://www.senoksl.com",
        "existingEmail":  "info@senoksl.com",
        "contactsCard":  "通用 | - | info@senoksl.com | -\nNoel Selvanayagam | President/Founder | - | -\nGerard Fernando | Managing Director | - | -"
    },
    {
        "recordId":  "recvni9FGq0KtU",
        "companyName":  "Jet Contractors",
        "country":  "摩洛哥",
        "website":  "https://www.jet-contractors.com",
        "existingEmail":  "contact@jet-contractors.com",
        "contactsCard":  "通用 | - | contact@jet-contractors.com | -"
    },
    {
        "recordId":  "recvni9FGqZ17d",
        "companyName":  "International Energy Technik Limited (IET Africa)",
        "country":  "肯尼亚",
        "website":  "https://www.ietafrica.com",
        "existingEmail":  "info@ietafrica.com",
        "contactsCard":  "通用 | - | info@ietafrica.com | +254 0113 737 430\nDaniel Hinds | Director (Group) | - | -"
    },
    {
        "recordId":  "recvni9FGqLeUa",
        "companyName":  "PowerGen Technologies Limited",
        "country":  "肯尼亚",
        "website":  "https://powergentechnologies.co.ke/",
        "existingEmail":  "info@powergentechnologies.co.ke",
        "contactsCard":  "通用 | - | info@powergentechnologies.co.ke | -"
    },
    {
        "recordId":  "recvnigYEzIt5b",
        "companyName":  "Encotec CJSC",
        "country":  "阿塞拜疆",
        "website":  "https://encotec.az",
        "existingEmail":  "encotec@encotec.az",
        "contactsCard":  "Ismayil Alizade | Managing Director | - | -\n通用 | - | encotec@encotec.az | -"
    },
    {
        "recordId":  "recvnig2wHsl3T",
        "companyName":  "Importadora Elétrica Brasília (IEB)",
        "country":  "巴西",
        "website":  "https://www.eletricabrasilia.com.br",
        "existingEmail":  "vendas@eletricabrasilia.com.br",
        "contactsCard":  "Victor Hugo Almeida Maria | - | - | -\n通用 | - | vendas@eletricabrasilia.com.br | +55 31 99743-4292"
    },
    {
        "recordId":  "recvnicJcOIj6H",
        "companyName":  "Millennium Energy Industries (MEI Solar)",
        "country":  "约旦",
        "website":  "https://meisolar.com",
        "existingEmail":  "info@meisolar.com",
        "contactsCard":  "Hisham Mikhi | General Manager | - | -\n通用 | - | info@meisolar.com | -"
    },
    {
        "recordId":  "recvni8IRJhHe1",
        "companyName":  "First Philec Inc.",
        "country":  "菲律宾",
        "website":  "https://www.firstphilec.com",
        "existingEmail":  "marketing@firstphilec.com",
        "contactsCard":  "Jan Edward Abena | Procurement Manager | - | -\n通用 | - | marketing@firstphilec.com | -\n通用 | - | tss@firstphilec.com | -"
    },
    {
        "recordId":  "recvnhHDSQj1si",
        "companyName":  "ТОО Спецэлектра",
        "country":  "哈萨克斯坦",
        "website":  "https://specel.kz",
        "existingEmail":  "info@specel.kz",
        "contactsCard":  "通用 | - | info@specel.kz | -\nЖакупов Даулет Муратович | 董事/руководитель | - | -"
    },
    {
        "recordId":  "recvnig2wH63pR",
        "companyName":  "PROING S.A. (Proyectos de Ingeniería S.A.)",
        "country":  "哥伦比亚",
        "website":  "https://www.proing.com.co",
        "existingEmail":  "licitaciones@proing.com.co",
        "contactsCard":  "通用 | - | proingsa@proing.com.co | -\n通用(招采) | - | licitaciones@proing.com.co | -"
    },
    {
        "recordId":  "recvnicJcOqJNn",
        "companyName":  "Mechanical Engineers \u0026 Contractors (MEC)",
        "country":  "约旦",
        "website":  "https://mecjo.com",
        "existingEmail":  "info@mecjo.com",
        "contactsCard":  "通用 | - | info@mecjo.com | -"
    },
    {
        "recordId":  "recvnigYEzeN6T",
        "companyName":  "Koçsan Trafo San. Tic. Ltd. Şti.",
        "country":  "土耳其",
        "website":  "https://kocsantrafo.com",
        "existingEmail":  "info@kocsantrafo.com",
        "contactsCard":  "通用 | - | info@kocsantrafo.com | -"
    },
    {
        "recordId":  "recvninCcwJBHH",
        "companyName":  "Fohama",
        "country":  "阿根廷",
        "website":  "https://fohama.com.ar",
        "existingEmail":  "ventas@fohama.com.ar",
        "contactsCard":  "通用 | 销售 | ventas@fohama.com.ar | +54 11 2346-0603\n通用 | 采购/供应商 | proveedores@fohama.com.ar | -\n通用 | 人力资源 | rrhh@fohama.com.ar | -"
    },
    {
        "recordId":  "recvnicuhLNXzv",
        "companyName":  "Greentech Power Solutions",
        "country":  "印度",
        "website":  "https://www.greentechps.in",
        "existingEmail":  "sales@greentechps.in",
        "contactsCard":  "Pawan Kumar | Managing Director | - | -\n通用 | - | sales@greentechps.in | -\n通用 | - | bbs@greentechps.in | -"
    },
    {
        "recordId":  "recvninCcwTGws",
        "companyName":  "Panama Electric Supply (PESSA)",
        "country":  "巴拿马",
        "website":  "https://panamaelectricsupply.com/",
        "existingEmail":  "info@panamaelectricsupply.com",
        "contactsCard":  "通用 | - | info@panamaelectricsupply.com | +507 6513-1967"
    },
    {
        "recordId":  "recvni9FGqWvwM",
        "companyName":  "Jumba Engineering Services Limited",
        "country":  "肯尼亚",
        "website":  "https://jesltd.co.ke",
        "existingEmail":  "jes@jesltd.co.ke",
        "contactsCard":  "通用 | - | jes@jesltd.co.ke | +254722266799"
    },
    {
        "recordId":  "recvnilDYu7mW9",
        "companyName":  "NM Tropical Power (T) Ltd",
        "country":  "坦桑尼亚",
        "website":  "https://www.tropical.co.tz/",
        "existingEmail":  "sales@tropicalint.com",
        "contactsCard":  "通用 | - | sales@tropicalint.com | +255 765 118 888"
    },
    {
        "recordId":  "recvnicJcODhGa",
        "companyName":  "International Electrical Industries Company LLC (INTELEC)",
        "country":  "阿曼",
        "website":  "https://intelec-me.com",
        "existingEmail":  "sales@intelec-me.com",
        "contactsCard":  "Sreekumar B. Nair | CEO | - | -\nMohammed Aldawood | Procurement Officer | - | -\nAmir Patel | Divisional Manager, Technical | - | -\n通用 | - | sales@intelec-me.com | -"
    },
    {
        "recordId":  "recvninCcwE5Av",
        "companyName":  "Trafoper – Transformadores Pergamino SRL",
        "country":  "阿根廷",
        "website":  "https://www.trafoper.com.ar",
        "existingEmail":  "info@trafoper.com.ar",
        "contactsCard":  "通用 | - | info@trafoper.com.ar | -"
    },
    {
        "recordId":  "recvninCcwdTGb",
        "companyName":  "Electromecánica KVA",
        "country":  "玻利维亚",
        "website":  "https://www.electromecanicakva.com",
        "existingEmail":  "info@electromecanicakva.com",
        "contactsCard":  "通用 | - | info@electromecanicakva.com | -"
    },
    {
        "recordId":  "recvnigYEzW0pC",
        "companyName":  "Usta Electric MMC (UstaElektrik)",
        "country":  "阿塞拜疆",
        "website":  "https://ustaelektrik.az",
        "existingEmail":  "info@ustaelektrik.az",
        "contactsCard":  "Özkan Altun | 总经理 | - | -\n通用 | - | info@ustaelektrik.az | -"
    },
    {
        "recordId":  "recvnicuhLclzU",
        "companyName":  "MAGLINE SWITCH BOARDS PVT LTD",
        "country":  "斯里兰卡",
        "website":  "https://www.magline.net",
        "existingEmail":  "magline.sales@magline.net",
        "contactsCard":  "通用 | - | magline.sales@magline.net | +94715810288\nSiriyal Fernando | CEO | - | -"
    },
    {
        "recordId":  "recvnicuhLlzGg",
        "companyName":  "Vikran Engineering Limited",
        "country":  "印度",
        "website":  "https://www.vikrangroup.com",
        "existingEmail":  "info@vikrangroup.com",
        "contactsCard":  "A. Markhedkar | Director | - | -\n通用 | - | info@vikrangroup.com | -"
    },
    {
        "recordId":  "recvnirsSUInoh",
        "companyName":  "Bahrain Switchgear \u0026 Lighting Industries (BSLI)",
        "country":  "巴林",
        "website":  "https://www.bahrainswitchgear.com",
        "existingEmail":  "info@bahrainswitchgear.com",
        "contactsCard":  "Zainab Jassim | Purchase Manager | - | -\nNithin Mohan | Assistant Manager - Sales | - | -\nNadeem Ahmad | Technology Support Manager / Business Development | - | -\n通用 | - | info@bahrainswitchgear.com | -"
    },
    {
        "recordId":  "recvnig2wHE3sy",
        "companyName":  "GERS S.A.",
        "country":  "哥伦比亚",
        "website":  "https://www.gers.com.co",
        "existingEmail":  "info@gers.com.co",
        "contactsCard":  "Andres Insuasty | Director Eficiencia y Calidad de Energía | - | -\nLuis Eduardo Aragon | Gerente | - | -\nVeronica Navarro Cardenas | Desarrollo de Negocios y Ventas | - | -\nJuliana Gutiérrez Correa | Desarrollo Comercial y Ventas | - | -\n通用 | - | info@gers.com.co | +573176408795"
    },
    {
        "recordId":  "recvnirsSUxxkb",
        "companyName":  "Northfields – For Oil Services LTD",
        "country":  "利比亚",
        "website":  "https://northfields.com.ly/",
        "existingEmail":  "info@northfields.com.ly",
        "contactsCard":  "通用 | - | info@northfields.com.ly | -"
    },
    {
        "recordId":  "recvnig2wHdhxW",
        "companyName":  "Meca Elétrica (Material Elétrico, Controles e Automação)",
        "country":  "巴西",
        "website":  "https://www.mecaeletrica.com.br",
        "existingEmail":  "vendas@mecaeletrica.com.br",
        "contactsCard":  "通用 | - | vendas@mecaeletrica.com.br | -"
    },
    {
        "recordId":  "recvnigYEzCZ7E",
        "companyName":  "Zaporizhia Transformer Association (ZTA) — ТОВ \"ВП \"ЗТА\"",
        "country":  "乌克兰",
        "website":  "https://zta.energy",
        "existingEmail":  "info@zta.energy",
        "contactsCard":  "通用 | - | info@zta.energy | -\n通用(市场部) | - | marketing@zta.energy | -"
    },
    {
        "recordId":  "recvnicuhLHkXj",
        "companyName":  "Trafo Link (Pvt) Ltd",
        "country":  "巴基斯坦",
        "website":  "https://www.trafolink.pk/",
        "existingEmail":  "info@trafolink.pk",
        "contactsCard":  "Abdul Rauf Khokhar | CEO | - | -\n通用 | - | info@trafolink.pk | -"
    },
    {
        "recordId":  "recvninCcwpPOX",
        "companyName":  "MECOM Transformadores (ANIF S.A.)",
        "country":  "阿根廷",
        "website":  "https://www.mecomtransformadores.com.ar/",
        "existingEmail":  "ventas.anif@gmail.com",
        "contactsCard":  "Sebastian Torre | Socio Gerente | - | -\n通用 | - | ventas.anif@gmail.com | -\n通用 | - | ventas1.anif@gmail.com | -\n通用 | - | ventas4.mecomtrafos@gmail.com | -\n通用 | - | ad4.mecomtrafos@gmail.com | -\n通用 | - | servicioinsitu.anif@gmail.com | -\n通用 | - | mecomtrafoanifsa@gmail.com | -"
    },
    {
        "recordId":  "recvnkMsuig6th",
        "companyName":  "Transcorp Power Limited",
        "country":  "尼日利亚",
        "website":  "https://transcorppower.com",
        "existingEmail":  "info@transcorppower.com",
        "contactsCard":  "Christopher Ezeafulukwe | MD/CEO | - | -\n通用 | - | info@transcorppower.com | -"
    },
    {
        "recordId":  "recvninCcw5QS2",
        "companyName":  "Electric Copper SRL",
        "country":  "玻利维亚",
        "website":  "https://electriccoppersrl.com",
        "existingEmail":  "electric.copper.ventas@gmail.com",
        "contactsCard":  "通用 | - | electric.copper.ventas@gmail.com | +591 76476537"
    },
    {
        "recordId":  "recvnilDYugh11",
        "companyName":  "Gedimex Sénégal",
        "country":  "塞内加尔",
        "website":  "https://www.legrand.sn/fr/distributeurs-revendeurs/gedimex",
        "existingEmail":  "gedimex@orange.sn",
        "contactsCard":  "通用 | - | gedimex@orange.sn | -"
    },
    {
        "recordId":  "recvnilDYujLVQ",
        "companyName":  "Cash Sale Stores Limited (Tronic)",
        "country":  "坦桑尼亚",
        "website":  "https://www.tronic.co.tz",
        "existingEmail":  "css@tronic.co.tz",
        "contactsCard":  "通用 | - | css@tronic.co.tz | -\n通用 | - | sales@tronic.co.tz | -"
    },
    {
        "recordId":  "recvnicuhLk6oZ",
        "companyName":  "Pyramid Consulting \u0026 Engineering Services",
        "country":  "巴基斯坦",
        "website":  "https://pces.com.pk",
        "existingEmail":  "pyramidconsultant@live.com",
        "contactsCard":  "通用 | - | pyramidconsultant@live.com | -\n通用 | - | pyramid.engg.consultant@hotmail.com | -"
    },
    {
        "recordId":  "recvnilDYuiZoe",
        "companyName":  "Belfort Tanzania Limited",
        "country":  "坦桑尼亚",
        "website":  "https://www.belfort.co.tz",
        "existingEmail":  "business@belfort.co.tz",
        "contactsCard":  "John Ackim | Sales and Marketing Manager | - | -\n通用 | - | business@belfort.co.tz | -"
    },
    {
        "recordId":  "recvnicJcO4gXa",
        "companyName":  "Larsen \u0026 Toubro (Oman) LLC",
        "country":  "阿曼",
        "website":  "https://larsentoubromfy.com",
        "existingEmail":  "infodesk@larsentoubro.com",
        "contactsCard":  "通用 | - | infodesk@larsentoubro.com | -"
    },
    {
        "recordId":  "recvnicJcO5pbx",
        "companyName":  "Oman Engineering \u0026 Contracting LLC",
        "country":  "阿曼",
        "website":  "https://omaneng.com",
        "existingEmail":  "info@omaneng.com",
        "contactsCard":  "通用 | - | info@omaneng.com | -"
    },
    {
        "recordId":  "recvnik6IxeV2T",
        "companyName":  "ОАО «Кыргызэнергострой»",
        "country":  "吉尔吉斯斯坦",
        "website":  "http://kes.kg",
        "existingEmail":  "kes@kes.kg",
        "contactsCard":  "Дайыров Азамат Эмилович | 董事长/总经理 | - | -\n通用 | - | kes@kes.kg | -"
    },
    {
        "recordId":  "recvnigYEzPIhE",
        "companyName":  "LLC Georgia SGEM (Georgia Spetsgidroenergomontazh)",
        "country":  "格鲁吉亚",
        "website":  "https://www.sgem.ge",
        "existingEmail":  "",
        "contactsCard":  "通用 | - | - | -\n公司电话1 | - | - | +995 551 717330\n公司电话2 | - | - | +995 555 474661"
    },
    {
        "recordId":  "recvnirsSUwGvU",
        "companyName":  "Al Nisf Electrical Company W.L.L",
        "country":  "科威特",
        "website":  "https://www.alnisf.com",
        "existingEmail":  "Snec-sales@alnisfgroup.com.kw",
        "contactsCard":  "Osama Muhammad Yusef Al-Nisf | Chairman | - | -\nMusab Salem Mohamed Al Nisf | CEO | - | -\nAmmar Salem Muhammad Al-Nisf | General Manager | - | -\n通用 | - | Snec-sales@alnisfgroup.com.kw | -"
    },
    {
        "recordId":  "recvni8IRJuq6F",
        "companyName":  "PT Sentra Elektrik Indonesia (SEI)",
        "country":  "印度尼西亚",
        "website":  "https://ptsei.co.id",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnik6IxADh1",
        "companyName":  "ООО «Электротехническая компания Таджикистан Лу Мин» (TLM)",
        "country":  "塔吉克斯坦",
        "website":  "http://tlm.tj/",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnirsSUM1om",
        "companyName":  "Global Electricity Services Company (GESCO) – الشركة العالمية لخدمات الكهرباء",
        "country":  "利比亚",
        "website":  "https://gesco.ly/en/",
        "existingEmail":  "gescomain@gesco-ly.com",
        "contactsCard":  "通用 | - | gescomain@gesco-ly.com | -"
    },
    {
        "recordId":  "recvni9FGqf1gh",
        "companyName":  "Grid Energy Company (GEC)",
        "country":  "摩洛哥",
        "website":  "https://gridenergy.ma",
        "existingEmail":  "company@gridenergy.ma",
        "contactsCard":  "SOUDASSI HASSAN | Chairman | - | -\nEL BAKKALI ADIL | Chairman | - | -\n通用 | - | company@gridenergy.ma | -"
    },
    {
        "recordId":  "recvnigYEz5Og9",
        "companyName":  "AzTransformer MMC",
        "country":  "阿塞拜疆",
        "website":  "https://aztransformer.com/en",
        "existingEmail":  "info@aztransformer.com",
        "contactsCard":  "通用 | - | info@aztransformer.com | +994502509250"
    },
    {
        "recordId":  "recvnilDYudpUm",
        "companyName":  "NM Tropical Power (T) Ltd (Tropical International Group Inc)",
        "country":  "坦桑尼亚",
        "website":  "https://www.tropical.co.tz",
        "existingEmail":  "sales@tropicalint.com",
        "contactsCard":  "通用 | - | sales@tropicalint.com | +255765118888\nHarshal Nikam | Sales Manager | - | -"
    },
    {
        "recordId":  "recvnicuhL4N8m",
        "companyName":  "Constant Power Solution Limited (CPSL)",
        "country":  "孟加拉国",
        "website":  "https://cpsl-bd.com",
        "existingEmail":  "info.cpslbd@gmail.com",
        "contactsCard":  "通用 | - | info.cpslbd@gmail.com | +8801611167616"
    },
    {
        "recordId":  "recvnig2wHPJfX",
        "companyName":  "HHGM (Hernández González Montajes y Mantenimiento)",
        "country":  "墨西哥",
        "website":  "https://www.hhgm.mx",
        "existingEmail":  "dircomercial@hhgm.mx",
        "contactsCard":  "Rodrigo Hernández González | Director General | - | -\n通用 | - | dircomercial@hhgm.mx | -"
    },
    {
        "recordId":  "recvnicuhLikjZ",
        "companyName":  "ARMA Electric Company",
        "country":  "孟加拉国",
        "website":  "https://armagroup.com.bd/armaelectriccompany/index.php",
        "existingEmail":  "info@armagroup.com.bd",
        "contactsCard":  "通用 | - | info@armagroup.com.bd | -\n通用 | - | armagroup@gmail.com | -"
    },
    {
        "recordId":  "recvnig2wHQune",
        "companyName":  "Transformadores y Control S.A. de C.V. (TYCSA)",
        "country":  "墨西哥",
        "website":  "https://transformadoresycontrol.com",
        "existingEmail":  "info@transformadoresycontrol.com",
        "contactsCard":  "Alberto Flores A. | Gerente General | - | -\n通用 | - | info@transformadoresycontrol.com | -"
    },
    {
        "recordId":  "recvnirsSUTG99",
        "companyName":  "الشركة العامة للأعمال الكهربائية القابضة (PEWCO – Holding Public Electrical Works Company)",
        "country":  "利比亚",
        "website":  "http://www.pewco.ly/en/",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvninCcwOqba",
        "companyName":  "Eléctricos y Logística del Centro S.A. (Elogit)",
        "country":  "巴拿马",
        "website":  "https://elogitpa.com",
        "existingEmail":  "ventas@elogitpa.com",
        "contactsCard":  "通用 | - | ventas@elogitpa.com | +507 6977-5801"
    },
    {
        "recordId":  "recvni8IRJmOxs",
        "companyName":  "CHC Engineering Co., Ltd.",
        "country":  "泰国",
        "website":  "https://chcengineering.com",
        "existingEmail":  "bidding@chcengineering.com",
        "contactsCard":  "Damrongrit Phansatian | Project Manager | - | -\n通用 | - | bidding@chcengineering.com | -"
    },
    {
        "recordId":  "recvnicuhLEM6j",
        "companyName":  "Hartek Group",
        "country":  "印度",
        "website":  "https://hartek.com",
        "existingEmail":  "info@hartek.com",
        "contactsCard":  "通用 | - | info@hartek.com | -\nHartek Singh | Chairman \u0026 Managing Director | - | -\nSimarpreet Singh | Executive Director \u0026 CEO | - | -\nGaurav Garg | Head - BD \u0026 Sales, Power Systems \u0026 Solar EPC | - | -\nGurjeet Singh | Head - Power Systems (VP) | - | -\nAmardeep Kaur | National Sales Head / GM Sales Power Distribution Products | - | -"
    },
    {
        "recordId":  "recvnigYEzaHPm",
        "companyName":  "INTERKABEL LLC",
        "country":  "阿塞拜疆",
        "website":  "https://interkabel.az",
        "existingEmail":  "info@interkabel.az",
        "contactsCard":  "通用 | - | info@interkabel.az | +994502360565"
    },
    {
        "recordId":  "recvnicuhLcguu",
        "companyName":  "LTL Transformers (Pvt) Ltd",
        "country":  "斯里兰卡",
        "website":  "https://www.ltlt.lk",
        "existingEmail":  "sales@ltl.lk",
        "contactsCard":  "通用 | - | sales@ltl.lk | -\n通用 | - | transformers@ltl.lk | -\n通用 | - | info@ltl.lk | -\nRukshika Pathberiya | CEO, LTL Transformers | - | -\nH D Chaminda | CTO / 前CEO | - | -\nVihanga Thepul | Procurement Executive | - | -"
    },
    {
        "recordId":  "recvnilDYu1jnr",
        "companyName":  "Afrizam Electrical Equipment Limited",
        "country":  "赞比亚",
        "website":  "https://www.afrizamee.com",
        "existingEmail":  "info@afrizamee.com",
        "contactsCard":  "通用 | - | info@afrizamee.com | -"
    },
    {
        "recordId":  "recvnicJcOo50p",
        "companyName":  "Energy Contracting (ET)",
        "country":  "约旦",
        "website":  "https://www.et-jo.com",
        "existingEmail":  "info@et-jo.com",
        "contactsCard":  "通用 | - | info@et-jo.com | -"
    },
    {
        "recordId":  "recvnirsSU43xX",
        "companyName":  "Galfar Al Misnad Engineering \u0026 Contracting W.L.L.",
        "country":  "卡塔尔",
        "website":  "https://www.galfarqatar.com.qa",
        "existingEmail":  "info@galfarqatar.com.qa",
        "contactsCard":  "Satish G. Pillai | Executive Director | - | -\nVinod K. Nair | General Manager, Purchase \u0026 IT | - | -\nJayamohan V. | Sr. General Manager, E\u0026I / Infrastructure / Building \u0026 FM | - | -\nIndu Anilkumar | Manager, Procurement | - | -\nNirdesh Parikh | Manager, Lead Equipment \u0026 Procurement Expeditor | - | -\n通用 | - | info@galfarqatar.com.qa | -"
    },
    {
        "recordId":  "recvnilDYubMKI",
        "companyName":  "Simba Electrical Ltd (Africab Group)",
        "country":  "赞比亚",
        "website":  "https://africab.co.tz/",
        "existingEmail":  "sales.zambia@africab.com",
        "contactsCard":  "通用 | - | sales.zambia@africab.com | +260967006666\nMikdad Lashkarwala | Project Manager | - | -\nMurtaza Malvi | - | - | -\nRahul Machhi | - | - | -"
    },
    {
        "recordId":  "recvni8IRJ71t6",
        "companyName":  "LGMEC Investment Joint Stock Company",
        "country":  "越南",
        "website":  "https://lgmec.com",
        "existingEmail":  "info@lgmec.vn",
        "contactsCard":  "通用 | - | info@lgmec.vn | -\n通用 | - | haphanlgmec@gmail.com | -\nMrs. Ha | 电容器业务（河内） | - | +84936777626\nMrs. Thao | 电气设备销售（河内） | - | +84968586613\nMr. Quang | 销售（胡志明市） | - | +84909338143"
    },
    {
        "recordId":  "recvni8IRJwM8w",
        "companyName":  "PC1 Group Joint Stock Company (formerly Power Construction JSC No.1 / PCC1)",
        "country":  "越南",
        "website":  "https://www.pc1group.vn",
        "existingEmail":  "ir@pc1group.vn",
        "contactsCard":  "通用 | - | ir@pc1group.vn | -\n通用 | - | cbtt@pc1group.vn | -\nVu Anh Duong | Group CEO | - | -\nHung Nguyen | Head of Business Development | - | -"
    },
    {
        "recordId":  "recvni9FGqKdip",
        "companyName":  "Isolux Corsan, S.A.",
        "country":  "安哥拉",
        "website":  "http://www.isoluxcorsan.com",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvni8IRJjmEj",
        "companyName":  "TNB Engineering Corporation Sdn Bhd",
        "country":  "马来西亚",
        "website":  "https://www.tnec.com.my",
        "existingEmail":  "tnec@tnb.com.my",
        "contactsCard":  "Ahmad Nizam Hassan | Managing Director | - | -\nMazran Khalid | Head, Contract, Legal \u0026 Procurement | - | -\nMuhamad Khairul Azam Hassim | Lead, Procurement | - | -\n通用 | - | tnec@tnb.com.my | -"
    },
    {
        "recordId":  "recvnilDYu636i",
        "companyName":  "MBH Power Group (MBH Power Ltd)",
        "country":  "喀麦隆",
        "website":  "https://www.mbhpower.com",
        "existingEmail":  "info@mbhpower.com",
        "contactsCard":  "Bhagwan Mukhi | Managing Director | - | -\nRakesh Mahapatra | COO \u0026 Director | - | -\nRohan Muley | Senior Procurement Manager | - | -\n通用 | - | info@mbhpower.com | -"
    },
    {
        "recordId":  "recvnig2wHKHyu",
        "companyName":  "Wesler S.A.C.",
        "country":  "秘鲁",
        "website":  "https://www.wesler.com.pe",
        "existingEmail":  "ventas@wesler.com.pe",
        "contactsCard":  "Maucaylle Palomino Yoler | Gerente General | - | -\n通用 | - | ventas@wesler.com.pe | -"
    },
    {
        "recordId":  "recvnik6Ixmqzi",
        "companyName":  "Adatech Mühendislik",
        "country":  "土库曼斯坦",
        "website":  "https://www.adatech.com.tr",
        "existingEmail":  "info@adatech.com.tr",
        "contactsCard":  "通用 | - | info@adatech.com.tr | -"
    },
    {
        "recordId":  "recvnicJcOSDOT",
        "companyName":  "Industrial Techniques Engineering Electro Mechanical Company (ITECo)",
        "country":  "约旦",
        "website":  "https://www.iteco-ind.com",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnig2wHkTRQ",
        "companyName":  "Elecnor Chile S.A.",
        "country":  "智利",
        "website":  "https://www.elecnor.cl",
        "existingEmail":  "elecnorchile@elecnor.com",
        "contactsCard":  "Jaime Bengoa Tomé | Gerente General | - | -\n通用 | - | elecnorchile@elecnor.com | -"
    },
    {
        "recordId":  "recvnicJcOzYmj",
        "companyName":  "Al Sharif Contracting (ASC) – Al Sharif Group",
        "country":  "沙特阿拉伯",
        "website":  "https://alsharifgroup.com",
        "existingEmail":  "info@alsharifgroup.com",
        "contactsCard":  "通用 | - | info@alsharifgroup.com | -"
    },
    {
        "recordId":  "recvnik6Ix6Wmc",
        "companyName":  "Mitaş Enerji (MITAS Energy \u0026 Metal Construction)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://www.mitasepc.com",
        "existingEmail":  "info@mitasepc.com",
        "contactsCard":  "通用 | - | info@mitasepc.com | -"
    },
    {
        "recordId":  "recvnhxt0zLtLo",
        "companyName":  "RenewEPC",
        "country":  "南非",
        "website":  "https://www.renewepc.co.za",
        "existingEmail":  "info@renewepc.co.za",
        "contactsCard":  "通用 | - | info@renewepc.co.za | -\nDaniël Loubser | Founder \u0026 CEO | - | -\nGary Olewagen | COO | - | -\nBarry Viljoen | Head of Engineering | - | -\nRaynard Weyers | CFO | - | -"
    },
    {
        "recordId":  "recvnig2wH1L9b",
        "companyName":  "INGELMEC S.A. (Ingenieros Electromecanicos S.A.)",
        "country":  "秘鲁",
        "website":  "https://ingelmec.com.pe/",
        "existingEmail":  "ingelmec@ingelmec.com.pe",
        "contactsCard":  "Jose Manuel Aguila Velasquez | Gerente General | - | -\n通用 | - | ingelmec@ingelmec.com.pe | -"
    },
    {
        "recordId":  "recvnigYEzZdZe",
        "companyName":  "Wise Enerji San. ve Tic. Ltd. Şti.",
        "country":  "土耳其",
        "website":  "https://wiseenerji.com",
        "existingEmail":  "sales@wiseenerji.com",
        "contactsCard":  "Orhan Bey | Yetkili (授权代表) | - | +905075221816\n通用 | - | sales@wiseenerji.com | -"
    },
    {
        "recordId":  "recvnilDYuFXkH",
        "companyName":  "Alphapower Electrical Technology PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://alphapowerenergy.com",
        "existingEmail":  "info@alphapowerenergy.com",
        "contactsCard":  "通用 | - | info@alphapowerenergy.com | -"
    },
    {
        "recordId":  "recvnigYEzACpz",
        "companyName":  "GES Genel Elektrik Sistemleri Yapım ve Mühendislik A.Ş.",
        "country":  "土耳其",
        "website":  "https://www.geselektrik.com.tr",
        "existingEmail":  "genel@geselektrik.com.tr",
        "contactsCard":  "Haci Ersoy | Deputy General Manager | - | -\nSerkan Öztürk | Project Management Director | - | -\n通用 | - | genel@geselektrik.com.tr | -"
    },
    {
        "recordId":  "recvninCcwMGU2",
        "companyName":  "ECUATRAN S.A.",
        "country":  "厄瓜多尔",
        "website":  "https://www.ecuatran.com",
        "existingEmail":  "ecuatran@ecuatran.com",
        "contactsCard":  "Diego Peñafiel | Gerente Nacional de Ventas | - | -\nXavier Gordillo | Gerente de Exportaciones | - | -\nFernando Hidalgo | Exportaciones/Distribuidores | - | -\nAlex Quinde | Gerente de Cadena de Suministro y Logística (采购/供应链) | - | -\n通用 | - | ecuatran@ecuatran.com | +593 999 36 6430\n通用(Quito) | - | ecuatran_uio@ecuatran.com | -\n通用(Guayaquil) | - | ecuatran_gye@ecuatran.com | -\n通用(出口) | - | ecuatran_exp@ecuatran.com | -"
    },
    {
        "recordId":  "recvninCcwezF3",
        "companyName":  "Artrans SA",
        "country":  "阿根廷",
        "website":  "https://www.artrans.com.ar",
        "existingEmail":  "ventasmza@artrans.com.ar",
        "contactsCard":  "Rubén Caparotta | Presidente | - | -\n通用 | - | ventasmza@artrans.com.ar | -\n通用 | - | administracion@artrans.com.ar | -"
    },
    {
        "recordId":  "recvnig2wHveUC",
        "companyName":  "Adeel Materiais Elétricos",
        "country":  "巴西",
        "website":  "https://adeel.com.br",
        "existingEmail":  "contato@adeel.com.br",
        "contactsCard":  "通用 | - | contato@adeel.com.br | -\nRafael Adorno | Diretor Financeiro (CFO) | - | -"
    },
    {
        "recordId":  "recvni9FGqrTw3",
        "companyName":  "MAXTRON MAROC",
        "country":  "摩洛哥",
        "website":  "https://www.maxtron.ma",
        "existingEmail":  "info@maxtron.ma",
        "contactsCard":  "Mohammed Alaa Bouzaid | Directeur Général / Manager | - | -\n通用 | - | info@maxtron.ma | -"
    },
    {
        "recordId":  "recvni8IRJtuyU",
        "companyName":  "Wescor Transformer Corporation",
        "country":  "菲律宾",
        "website":  "https://www.wescortransformer.com.ph",
        "existingEmail":  "info@wescortransformer.com",
        "contactsCard":  "通用 | - | info@wescortransformer.com | +639267194694"
    },
    {
        "recordId":  "recvni8IRJCa2R",
        "companyName":  "PT. Perkasa Adi Daya Indonesia (PADI Electric)",
        "country":  "印度尼西亚",
        "website":  "https://padi-electric.com",
        "existingEmail":  "sales@padi-electric.com",
        "contactsCard":  "通用 | - | sales@padi-electric.com | 08119913333"
    },
    {
        "recordId":  "recvnicJcOZ2l4",
        "companyName":  "alfanar (Al Fanar Company)",
        "country":  "沙特阿拉伯",
        "website":  "https://www.alfanar.com",
        "existingEmail":  "info@alfanar.com",
        "contactsCard":  "通用 | - | info@alfanar.com | -\nHazem Al Hmoud | Manager, Procurement | - | -\nMohamed Hakam | Procurement \u0026 Strategic Sourcing Manager | - | -\nAli Oudat | Manager, Procurement | - | -\nJamal Mohammad | Manager, Purchasing | - | -"
    },
    {
        "recordId":  "recvnigYEzVu0o",
        "companyName":  "EMTA Enerji (EMTA Electric Engineering Construction Contracting and Trade Inc.)",
        "country":  "土耳其",
        "website":  "https://emtaenergy.com",
        "existingEmail":  "info@emta.com.tr",
        "contactsCard":  "通用 | - | info@emta.com.tr | -"
    },
    {
        "recordId":  "recvnicuhLAaia",
        "companyName":  "Energy Plus Electric",
        "country":  "孟加拉国",
        "website":  "https://www.energyplus.com.bd/",
        "existingEmail":  "energyplusbd2009@gmail.com",
        "contactsCard":  "Mr. A. K. Azad | 联系人 | - | +8801911486666\n通用 | - | energyplusbd2009@gmail.com | -\n通用 | - | info@energyplus.com.bd | -"
    },
    {
        "recordId":  "recvninCcwStsu",
        "companyName":  "Eléctrico Robalino",
        "country":  "厄瓜多尔",
        "website":  "https://electricorobalino.com/",
        "existingEmail":  "ventas@electricorobalino.com",
        "contactsCard":  "通用 | - | ventas@electricorobalino.com | +593 999 920 775"
    },
    {
        "recordId":  "recvni8IRJsLv4",
        "companyName":  "MIESCOR (Meralco Industrial Engineering Services Corporation)",
        "country":  "菲律宾",
        "website":  "https://www.miescor.ph",
        "existingEmail":  "marketing.mi@miescor.ph",
        "contactsCard":  "Richard Ochava | President \u0026 CEO | - | -\nFerdinand Geluz | Chairman | - | -\n通用（Marketing/Proposals） | - | marketing.mi@miescor.ph | -\n通用（Supply Chain/Accreditation） | - | accreditation@miescor.ph | -"
    },
    {
        "recordId":  "recvni8IRJWQNx",
        "companyName":  "Celeasco (Communications Electrical Equipment \u0026 Supply Co., Inc.)",
        "country":  "菲律宾",
        "website":  "https://celeasco.com",
        "existingEmail":  "sales@celeasco.com",
        "contactsCard":  "通用 | - | sales@celeasco.com | -\n通用 | - | newbusiness@celeasco.com | -\n通用 | - | hr@celeasco.com | -\nCristine Ann | Manager, Purchasing \u0026 Inventory Control | - | -"
    },
    {
        "recordId":  "recvni8IRJKjyu",
        "companyName":  "YPN Electrical Engineering \u0026 Construction (Sarawak) Sdn Bhd",
        "country":  "马来西亚",
        "website":  "https://ypnsarawak.com.my",
        "existingEmail":  "ypnelect.sarawak@gmail.com",
        "contactsCard":  "通用 | - | ypnelect.sarawak@gmail.com | -"
    },
    {
        "recordId":  "recvnik6Ix9iUp",
        "companyName":  "ОАО «Трансформатор»",
        "country":  "塔吉克斯坦",
        "website":  "未找到官网",
        "existingEmail":  "aoot@khatlon.com",
        "contactsCard":  "Бегматов Зикрулло Муродилоевич | 总经理 | - | -\n通用 | - | aoot@khatlon.com | -"
    },
    {
        "recordId":  "recvnirsSUWgyo",
        "companyName":  "Kuwait Electromechanical Company General Trading \u0026 Contracting",
        "country":  "科威特",
        "website":  "https://www.kwelco.com",
        "existingEmail":  "info@kwelco.com",
        "contactsCard":  "通用 | - | info@kwelco.com | -"
    },
    {
        "recordId":  "recvnicuhLIuX9",
        "companyName":  "Hayleys Fentons Limited",
        "country":  "斯里兰卡",
        "website":  "https://hayleysfentons.com",
        "existingEmail":  "info@hayleysfentons.com",
        "contactsCard":  "Roshani Dharmaratne | Director - Business Development | - | -\nChathurka Dewapriya | Deputy General Manager - Utility Projects | - | -\nDhammika Wijesinghe | Assistant Manager - Supply Chain | - | -\nRehan Rishafy | Senior Manager - Business Development | - | -\n通用 | - | info@hayleysfentons.com | -"
    },
    {
        "recordId":  "recvnirsSUEEJy",
        "companyName":  "Kharafi National KSC",
        "country":  "科威特",
        "website":  "https://www.kharafinational.com.eg",
        "existingEmail":  "egypt@kharafinational.com.eg",
        "contactsCard":  "Waleed Al-Kharafi | Vice Chairman \u0026 CEO | - | -\nSamir Abdel Latif | General Manager Operations | - | -\n通用 | - | egypt@kharafinational.com.eg | -"
    },
    {
        "recordId":  "recvni9FGqzIiP",
        "companyName":  "Reroy Cables Limited",
        "country":  "加纳",
        "website":  "https://reroycable.com",
        "existingEmail":  "sales@reroycable.com",
        "contactsCard":  "通用 | - | info@reroycable.com | -\n通用 | - | sales@reroycable.com | -\n通用 | - | sales-accra@reroycable.com | -"
    },
    {
        "recordId":  "recvnilDYuyG2F",
        "companyName":  "Centrale d\u0027Achat Momath Cissé (CAMC Sénégal)",
        "country":  "塞内加尔",
        "website":  "https://camc-senegal.com",
        "existingEmail":  "contact@camc-senegal.com",
        "contactsCard":  "通用 | - | contact@camc-senegal.com | -\n通用 | - | ops@camc-senegal.com | -"
    },
    {
        "recordId":  "recvninCcw47fU",
        "companyName":  "Ingener S.A. (Sucursal Bolivia)",
        "country":  "玻利维亚",
        "website":  "https://www.ingener.com",
        "existingEmail":  "contacto@ingener.com",
        "contactsCard":  "通用 | - | contacto@ingener.com | -"
    },
    {
        "recordId":  "recvnilDYuN2vK",
        "companyName":  "MAGELEC CAM",
        "country":  "喀麦隆",
        "website":  "http://www.magelec-cam.com/",
        "existingEmail":  "contact@magelec-cam.com",
        "contactsCard":  "Guy Nama Atangana Foe | 销售总监 | - | -\n通用 | - | contact@magelec-cam.com | -"
    },
    {
        "recordId":  "recvni9FGqGmA8",
        "companyName":  "iPower for Electrical Service \u0026 Supplies",
        "country":  "埃及",
        "website":  "https://ipower-eg.com",
        "existingEmail":  "info@ipower-eg.com",
        "contactsCard":  "Ahmed Saady | Founder \u0026 Operation Executive | - | -\nMohamed Saady | Managing Partner | - | -\n通用 | - | info@ipower-eg.com | -"
    },
    {
        "recordId":  "recvni9FGqC8T0",
        "companyName":  "Tronic Kenya",
        "country":  "肯尼亚",
        "website":  "https://www.tronic.co.ke",
        "existingEmail":  "express@tronic.co.ke",
        "contactsCard":  "通用 | - | express@tronic.co.ke | -\nMohammedali Punjani | Country Manager | - | -\nMohamed Rehan Amin | Assistant Manager | - | -\nKashif Anwer | Ecommerce Manager | - | -"
    },
    {
        "recordId":  "recvnik6IxoHd7",
        "companyName":  "GSA Group (GSA Energy LLP / GSA Construction LLP)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://gsa.group/en",
        "existingEmail":  "info@gsa.group",
        "contactsCard":  "通用 | - | info@gsa.group | -"
    },
    {
        "recordId":  "recvnigYEzOhtj",
        "companyName":  "Energoaparatura S.A.",
        "country":  "波兰",
        "website":  "https://enap.com.pl",
        "existingEmail":  "poczta@enap.com.pl",
        "contactsCard":  "Tomasz Michalik | Prezes Zarządu (董事长/总经理) | - | -\nPaweł Zych | Dyrektor ds. Produkcji (生产总监) | - | -\nTomasz Badura | Dyrektor ds. Technicznych (技术总监) | - | -\nAndrzej Janowski | Kierownik Działu Administracji (行政部经理) | - | -\n通用 | - | poczta@enap.com.pl | -"
    },
    {
        "recordId":  "recvnhHDSQtF0S",
        "companyName":  "O\u0027zelektroapparat-Electroshield JSC",
        "country":  "乌兹别克斯坦",
        "website":  "https://uzea.uz",
        "existingEmail":  "cc@uzea.uz",
        "contactsCard":  "Vladimir Royuk | General Director | - | -\n通用 | - | cc@uzea.uz | -"
    },
    {
        "recordId":  "recvnirsSUM6hh",
        "companyName":  "SARL SODIMFEL (Sodimfel Zerroug \u0026 Cie)",
        "country":  "阿尔及利亚",
        "website":  "https://sarlsodimfel.com",
        "existingEmail":  "-",
        "contactsCard":  "Zoubir Zerroug | Gérant (总经理) | - | 0550460983\nAbderraouf Zerroug | Cadre technique (技术主管) | - | -\nZerroug (名字未公开) | Directeur commercial (商务总监) | - | -"
    },
    {
        "recordId":  "recvnicJcO5lmI",
        "companyName":  "Al Arz Electrical Ware Trading",
        "country":  "阿联酋",
        "website":  "https://www.alarzelectrical.com",
        "existingEmail":  "sales@alarzelectrical.com",
        "contactsCard":  "通用 | - | sales@alarzelectrical.com | +971528079089"
    },
    {
        "recordId":  "recvnik6IxdUn2",
        "companyName":  "Çalık Enerji Sanayi ve Ticaret A.Ş.",
        "country":  "土库曼斯坦",
        "website":  "https://www.calikenerji.com",
        "existingEmail":  "info@calikenerji.com",
        "contactsCard":  "通用 | - | info@calikenerji.com | -\nUygar Tapan | Procurement Chief | - | -\nSelen Bayrak | Procurement Chief | - | -\nBahadir Duman | Procurement Chief | - | -"
    },
    {
        "recordId":  "recvnik6IxOEVQ",
        "companyName":  "Energoupjunchilik Enterprise of Turkmenenergo State Power Corporation",
        "country":  "土库曼斯坦",
        "website":  "https://minenergo.gov.tm",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvni9FGqdTw4",
        "companyName":  "Powa Systems Engineering and Electrical Services Limited",
        "country":  "加纳",
        "website":  "https://powasystemsgh.com",
        "existingEmail":  "info@powasystemsgh.com",
        "contactsCard":  "通用 | - | info@powasystemsgh.com | -"
    },
    {
        "recordId":  "recvni9FGq2P1J",
        "companyName":  "Elektra - Electricidade e Águas de Angola, Lda",
        "country":  "安哥拉",
        "website":  "https://www.elektra.co.ao",
        "existingEmail":  "elektra@elektra.co.ao",
        "contactsCard":  "通用 | - | elektra@elektra.co.ao | -"
    },
    {
        "recordId":  "recvnik6Ix0eQB",
        "companyName":  "ОсОО «МонтажЭлектроСервис»",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://mes.company/",
        "existingEmail":  "mes@mes.company",
        "contactsCard":  "通用 | - | mes@mes.company | -"
    },
    {
        "recordId":  "recvnilDYuF0l2",
        "companyName":  "ETM – Entreprise des Travaux Modernes",
        "country":  "塞内加尔",
        "website":  "http://etmsenegal.net/",
        "existingEmail":  "etm@etmsenegal.net",
        "contactsCard":  "通用 | - | etm@etmsenegal.net | -"
    },
    {
        "recordId":  "recvnhxt0zmFUq",
        "companyName":  "AirFreak Nigeria Limited",
        "country":  "尼日利亚",
        "website":  "http://airfreaklimited.com",
        "existingEmail":  "hello@airfreaklimited.com",
        "contactsCard":  "Mr. Falade Adedayo Victor | CEO | - | -\nMr. Rotimi Omotehinse | COO | - | -\nMr. Alaka O. Habib | General Manager | - | -\nEngr. Faloseyi O. Daniel | Director | - | -\nFalade Peter Jolaolu | Project Coordinator | - | -\nFadugba A. Omotayo | HSE Manager | - | -\n通用 | - | hello@airfreaklimited.com | -"
    },
    {
        "recordId":  "recvni8IRJcjIH",
        "companyName":  "Chint Malaysia (Alpha Automation (Selangor) Sdn Bhd)",
        "country":  "马来西亚",
        "website":  "https://www.chintmalaysia.com",
        "existingEmail":  "chintmalaysia@alphasel.com",
        "contactsCard":  "Tey Siang Leng | Executive Director | - | -\n通用 | - | chintmalaysia@alphasel.com | -"
    },
    {
        "recordId":  "recvnicuhLyxyV",
        "companyName":  "Power Mech Projects Limited",
        "country":  "印度",
        "website":  "https://powermechprojects.com",
        "existingEmail":  "info@powermech.net",
        "contactsCard":  "通用 | - | info@powermech.net | -\nS.K. Kodandaramaiah | Director - Business Development | - | -\nG Srinivasulu | Executive Director (Non-Board, 采购/供应链) | - | -\nSrinivasan Selvaraj | Executive Director - Projects | - | -"
    },
    {
        "recordId":  "recvni9FGqpyen",
        "companyName":  "SOCOMELEC IVOIRE (Société Commerciale de Matériels Électriques)",
        "country":  "科特迪瓦",
        "website":  "https://socomelecivoire.ci",
        "existingEmail":  "contact@socomelecivoire.ci",
        "contactsCard":  "Clovis Voly | Directeur Technique Et Commercial | - | -\nEve Ouga | Technico-commercial | - | -\n通用 | - | contact@socomelecivoire.ci | -"
    },
    {
        "recordId":  "recvninCcwiK4x",
        "companyName":  "Speed Electroservice S.R.L.",
        "country":  "玻利维亚",
        "website":  "https://electroservice.com.bo",
        "existingEmail":  "info@electroservice.com.bo",
        "contactsCard":  "通用 | - | info@electroservice.com.bo | -"
    },
    {
        "recordId":  "recvnig2wHrGtl",
        "companyName":  "Grupo TEI México",
        "country":  "墨西哥",
        "website":  "https://www.grupoteimexico.com.mx/",
        "existingEmail":  "b2b@grupoteimexico.com.mx",
        "contactsCard":  "通用 | - | b2b@grupoteimexico.com.mx | +524428335259"
    },
    {
        "recordId":  "recvni9FGq2RSn",
        "companyName":  "2M Electric Group for Electrical Industries",
        "country":  "埃及",
        "website":  "https://2melectricgroup.com",
        "existingEmail":  "info@2melectricgroup.com",
        "contactsCard":  "Mahmoud Ali El-Hadary | Chairman of the Board | - | -\n通用 | - | info@2melectricgroup.com | -\n通用(KSA) | - | ksa@2melectricgroup.com | -"
    },
    {
        "recordId":  "recvnigYEzpsJM",
        "companyName":  "Surtaş Elektrik Cihazları San. ve Tic. A.Ş. (Surtaş Trafo)",
        "country":  "土耳其",
        "website":  "https://surtaselektrik.com.tr",
        "existingEmail":  "export@surtaselektrik.com.tr",
        "contactsCard":  "通用 | - | info@surtaselektrik.com.tr | -\n通用 | - | satis@surtaselektrik.com.tr | -\n通用 | - | export@surtaselektrik.com.tr | -\n通用 | - | uretim@surtaselektrik.com.tr | -\n通用 | - | info@surtastrafo.com.tr | -\n通用 | - | export@surtastrafo.com.tr | +905531772651"
    },
    {
        "recordId":  "recvnirsSUSQOW",
        "companyName":  "Gulf Cables \u0026 Electrical Industries Group Co. K.S.C.P",
        "country":  "科威特",
        "website":  "https://www.gulfcable.com",
        "existingEmail":  "info@gulfcable.com",
        "contactsCard":  "Abdel Rahman Mohamed Ibrahim Emam | Purchase Manager | - | -\nAbdulrazaq Al-Dobayan | Executive Director (Sales \u0026 Marketing) | - | -\nMajed H. AL-Khalaf | Local Sales Manager | - | -\nAli Mohammad Alhogal | Marketing Manager | - | -\nJames Mathew | Export Sales In-charge | - | -\n通用 | - | info@gulfcable.com | -"
    },
    {
        "recordId":  "recvnigYEzkVLx",
        "companyName":  "PLUTON Group (LLC Pluton IC)",
        "country":  "乌克兰",
        "website":  "https://pluton.ua/en",
        "existingEmail":  "info@pluton.ua",
        "contactsCard":  "Євген Овсянікер | 总经理(Director) | - | -\n通用 | - | info@pluton.ua | -\n通用 | - | sales@pluton.ua | -"
    },
    {
        "recordId":  "recvnicJcOemc2",
        "companyName":  "Haider Murad Group (HMG)",
        "country":  "约旦",
        "website":  "https://hmg.jo",
        "existingEmail":  "info@hmg.jo",
        "contactsCard":  "通用 | - | info@hmg.jo | -\n通用 | - | customer.care@hmg.jo | -"
    },
    {
        "recordId":  "recvnicuhLVb4X",
        "companyName":  "Ceylex Engineering (Pvt) Ltd",
        "country":  "斯里兰卡",
        "website":  "https://www.ceylex.com",
        "existingEmail":  "info@ceylex.com",
        "contactsCard":  "通用 | - | info@ceylex.com | +94 741 717269\nNisal Perera | Chief Executive Officer / Director | - | -\nDilani Sirimanne | Project Manager | - | -"
    },
    {
        "recordId":  "recvnig2wHWSWv",
        "companyName":  "RHONA PERÚ S.A.C.",
        "country":  "秘鲁",
        "website":  "https://rhona.pe",
        "existingEmail":  "ventas@rhona.pe",
        "contactsCard":  "Jorge Chire | Jefe de Ventas | - | -\nJuan H. | Ejecutivo Senior Corporativo - Ingeniería Electrónica | - | -\n通用 | - | ventas@rhona.pe | +51 981 507 338"
    },
    {
        "recordId":  "recvnilDYuQRRw",
        "companyName":  "Electricool Tanzania Limited",
        "country":  "坦桑尼亚",
        "website":  "https://electricool.co.tz",
        "existingEmail":  "info@electricool.co.tz",
        "contactsCard":  "通用 | - | info@electricool.co.tz | -\n通用 | - | sales@electricool.co.tz | -"
    },
    {
        "recordId":  "recvninCcwXQPD",
        "companyName":  "SACDE (Sociedad Argentina de Construcción y Desarrollo Estratégico S.A.)",
        "country":  "阿根廷",
        "website":  "https://www.sacde.com.ar",
        "existingEmail":  "contacto@sacde.com.ar",
        "contactsCard":  "通用 | - | contacto@sacde.com.ar | -\nPablo Brottier | Director Ejecutivo Comercial | - | -\nAdrian Oscar Torres | Área de Compras | - | -"
    },
    {
        "recordId":  "recvninCcw7G7S",
        "companyName":  "PROA S.A. (Proyectos y Obras Americanas)",
        "country":  "阿根廷",
        "website":  "https://www.proasa.com.ar",
        "existingEmail":  "-",
        "contactsCard":  "Fabian Alberto Peralta | Gerente de Compras | - | -\nJorge Polla | Director y Accionista | - | -\nJuan Freije | Área Comercial / Ventas | - | -\nAracelis Márquez | Gerente | - | -"
    },
    {
        "recordId":  "recvni8IRJZzJ6",
        "companyName":  "PT Sentra Elektrikal Prima",
        "country":  "印度尼西亚",
        "website":  "https://en.sentraprima.com",
        "existingEmail":  "",
        "contactsCard":  "Zulpa Zakir | Director | - | -\nYahya Sulaiman | Project Manager | - | -\n通用 | - | - | +6281289717745"
    },
    {
        "recordId":  "recvnicuhLqZQT",
        "companyName":  "Saif Powertec Limited",
        "country":  "孟加拉国",
        "website":  "https://www.saifpowertecltd.com",
        "existingEmail":  "info@saifpowertec.com",
        "contactsCard":  "Tarafder Nigar Sultana | Chairman | - | -\nTarafder Ruhul Amin | Managing Director | - | -\nAkram Hossain | Executive Director | - | -\n通用 | - | info@saifpowertec.com | -"
    },
    {
        "recordId":  "recvnik6IxLMtw",
        "companyName":  "ЗАО «ТАДЭС» (CJSC TADES)",
        "country":  "塔吉克斯坦",
        "website":  "https://tades.com",
        "existingEmail":  "info@tades.com",
        "contactsCard":  "通用 | - | info@tades.com | -"
    },
    {
        "recordId":  "recvnigYEzO0pz",
        "companyName":  "Tümpa Elektrik Malzemeleri Ticaret Ve Pazarlama A.Ş.",
        "country":  "土耳其",
        "website":  "https://tumpaelektrik.com",
        "existingEmail":  "info@tumpaelektrik.com",
        "contactsCard":  "通用 | - | info@tumpaelektrik.com | -\nENİS SANCAR | Foreign Trade Manager | - | -\nAsmar Shukurova | Export Sales Executive | - | -\nDilara Sarıalıoglu | 采购专员 (Satın Alma Uzmanı) | - | -\nCisel Okumus | Owner | - | -"
    },
    {
        "recordId":  "recvnigYEzQ32c",
        "companyName":  "MECC Group",
        "country":  "阿塞拜疆",
        "website":  "https://www.mecc.az",
        "existingEmail":  "office@mecc.az",
        "contactsCard":  "通用 | - | office@mecc.az | -"
    },
    {
        "recordId":  "recvnicJcOiWP7",
        "companyName":  "Emirates Electrical Engineering LLC (EEE)",
        "country":  "阿联酋",
        "website":  "https://eee-uae.com",
        "existingEmail":  "eee@alrostamanigroup.ae",
        "contactsCard":  "Prabash Manthara | General Manager | - | -\nNithyananda Pai | Supply Chain Manager | - | -\n通用 | - | eee@alrostamanigroup.ae | -\n通用(Abu Dhabi) | - | eeead@alrostamanigroup.ae | -"
    },
    {
        "recordId":  "recvnik6IxX2lk",
        "companyName":  "Sumitomo Corporation",
        "country":  "土库曼斯坦",
        "website":  "https://www.sumitomocorp.com/en/cis/about/list",
        "existingEmail":  "",
        "contactsCard":  "通用 | - | - | -\n办公室电话（阿什哈巴德）: +993-12-46-91-42（无公开邮箱/个人联系人）"
    },
    {
        "recordId":  "recvnicuhLbZ8Q",
        "companyName":  "Rizwan Trade Linkers (RTL)",
        "country":  "巴基斯坦",
        "website":  "https://www.rtlpakistan.com",
        "existingEmail":  "sales@rtlpakistan.com",
        "contactsCard":  "通用 | - | sales@rtlpakistan.com | -"
    },
    {
        "recordId":  "recvnirsSUEK4p",
        "companyName":  "Voltamp Switchgear Co. W.L.L.",
        "country":  "巴林",
        "website":  "https://voltampswitchgearbh.com/",
        "existingEmail":  "voltamp@batelco.com.bh",
        "contactsCard":  "通用 | - | voltamp@batelco.com.bh | -\nMoosa | 联系人 | - | -"
    },
    {
        "recordId":  "recvnicuhLpxFm",
        "companyName":  "Pan Power International (Pvt.) Ltd.",
        "country":  "巴基斯坦",
        "website":  "https://www.ppil.com.pk",
        "existingEmail":  "sales@ppil.com.pk",
        "contactsCard":  "通用 | - | sales@ppil.com.pk | -"
    },
    {
        "recordId":  "recvnhxt0zwjFA",
        "companyName":  "Energo Nigeria Ltd.",
        "country":  "尼日利亚",
        "website":  "https://energonigeria.com",
        "existingEmail":  "office@energonigeria.com",
        "contactsCard":  "Predrag Mihel | Managing Director | - | -\n通用 | - | office@energonigeria.com | -"
    },
    {
        "recordId":  "recvnilDYu0NpK",
        "companyName":  "Bridgetech PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://www.bridgetechplc.com",
        "existingEmail":  "reception@bridgetechplc.com",
        "contactsCard":  "通用 | - | reception@bridgetechplc.com | -\n通用 | - | elias@bridgetechplc.com | -\n通用 | - | addistransformerswitchgears@gmail.com | -"
    },
    {
        "recordId":  "recvnirsSUuZhf",
        "companyName":  "Powertech International W.L.L.",
        "country":  "巴林",
        "website":  "https://www.powertechbh.com/",
        "existingEmail":  "sales@powertechbh.com",
        "contactsCard":  "通用 | - | sales@powertechbh.com | -"
    },
    {
        "recordId":  "recvnilDYumwbP",
        "companyName":  "Amplifi Electrics Limited",
        "country":  "坦桑尼亚",
        "website":  "https://amplifielectrics.co.tz/",
        "existingEmail":  "info@amplifielectrics.co.tz",
        "contactsCard":  "Hussein Somji | Founder \u0026 Managing Director | - | -\nMohamed Rustom | Marketing Manager / Project Manager | - | -\nManoj Muthukumar | Technical Manager | - | -\nMelvyn Gomes | Sales Technical Engineer | - | -\n通用 | - | info@amplifielectrics.co.tz | -"
    },
    {
        "recordId":  "recvni9FGqlI7g",
        "companyName":  "Elumira SARL",
        "country":  "摩洛哥",
        "website":  "https://elumira.ma",
        "existingEmail":  "contact@elumira.ma",
        "contactsCard":  "通用 | - | contact@elumira.ma | -"
    },
    {
        "recordId":  "recvni8IRJxwwi",
        "companyName":  "Thai Maxwell Electric Co., Ltd.",
        "country":  "泰国",
        "website":  "https://www.thaimaxwell.com",
        "existingEmail":  "info@tme.bz",
        "contactsCard":  "Shao Ho Yong | Managing Director | - | -\n通用 | - | info@tme.bz | -"
    },
    {
        "recordId":  "recvnigYEzNsYA",
        "companyName":  "EcoVille Georgia",
        "country":  "格鲁吉亚",
        "website":  "https://ecoville.ge/en/",
        "existingEmail":  "info@ecoville.ge",
        "contactsCard":  "Mamuka Mchedlishvili | CEO | - | -\n通用 | - | info@ecoville.ge | -"
    },
    {
        "recordId":  "recvni8IRJYdtM",
        "companyName":  "Cypark Resources Berhad",
        "country":  "马来西亚",
        "website":  "https://www.cypark.com",
        "existingEmail":  "info@crbenv.com",
        "contactsCard":  "Dato\u0027 Hamidah Moris (Ami Moris) | Group Managing Director | - | -\nFahmi Nazrin Jamaludin | Head of Contracts, Commercial \u0026 Procurement | - | -\n通用 | - | info@crbenv.com | -"
    },
    {
        "recordId":  "recvnirsSUJrRw",
        "companyName":  "Telegence Trading \u0026 Contracting W.L.L",
        "country":  "卡塔尔",
        "website":  "https://www.telegenceqatar.com",
        "existingEmail":  "business@telegenceqatar.com",
        "contactsCard":  "通用 | - | business@telegenceqatar.com | -"
    },
    {
        "recordId":  "recvnilDYuLa6D",
        "companyName":  "Addis Transformer \u0026 Switchgears PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://addistransformer.com",
        "existingEmail":  "info@addistransformer.com",
        "contactsCard":  "Yeshiwas Shibabaw | Chairman \u0026 Managing Director | - | -\nAdapa Ramesh Babu | Chief Operating Officer (COO) | - | -\nEyayu Alebachew | General Manager | - | -\nElias Shibabaw | Engineering \u0026 Procurement Head | - | -\n通用 | - | info@addistransformer.com | -\n通用 | - | factory@addistransformer.com | -\n通用 | - | ats2012@ethionet.et | -"
    },
    {
        "recordId":  "recvni8IRJHvtg",
        "companyName":  "Lim Kim Hai Electric (M) Sdn Bhd (LKH Electric)",
        "country":  "马来西亚",
        "website":  "https://limkimhai.com.my",
        "existingEmail":  "sales@limkimhai.com.my",
        "contactsCard":  "通用 | - | sales@limkimhai.com.my | -"
    },
    {
        "recordId":  "recvni9FGqA8zl",
        "companyName":  "Prologic Technologies",
        "country":  "肯尼亚",
        "website":  "https://prologictechnologies.co.ke/",
        "existingEmail":  "info@prologictechnologies.co.ke",
        "contactsCard":  "Stephen Got | Director | - | -\n通用 | - | info@prologictechnologies.co.ke | -"
    },
    {
        "recordId":  "recvnilDYuB2wc",
        "companyName":  "Sigma Electric PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://www.sigmaeth.com",
        "existingEmail":  "info@sigmaeth.com",
        "contactsCard":  "通用 | - | info@sigmaeth.com | -"
    },
    {
        "recordId":  "recvnirsSUPev8",
        "companyName":  "Toshiba Power Systems (Kuwait) Co. W.L.L.",
        "country":  "科威特",
        "website":  "https://www.tpsk.com.kw",
        "existingEmail":  "-",
        "contactsCard":  "Ahmed El Sayed Mahmoud El Sayed | 关键负责人 | - | -"
    },
    {
        "recordId":  "recvnig2wHGCBo",
        "companyName":  "Cameleco SAS",
        "country":  "哥伦比亚",
        "website":  "https://cameleco.com",
        "existingEmail":  "servicioalcliente@cameleco.com",
        "contactsCard":  "通用 | - | servicioalcliente@cameleco.com | 3122268843"
    },
    {
        "recordId":  "recvnicuhLF8ze",
        "companyName":  "Capital Powertech",
        "country":  "孟加拉国",
        "website":  "https://capitalpowertechbd.com",
        "existingEmail":  "info@capitalpowertechbd.com",
        "contactsCard":  "通用 | - | info@capitalpowertechbd.com | -\n通用 | - | capitalpowertech06@gmail.com | -"
    },
    {
        "recordId":  "recvnilDYuaqWM",
        "companyName":  "Matelec SARL",
        "country":  "塞内加尔",
        "website":  "-",
        "existingEmail":  "-",
        "contactsCard":  "通用 | - | - | -"
    },
    {
        "recordId":  "recvnilDYuHk0Z",
        "companyName":  "HENTGES SARL",
        "country":  "喀麦隆",
        "website":  "https://www.hentges.eu/en/cam/",
        "existingEmail":  "cameroon@hentges.eu",
        "contactsCard":  "Pierre Celestin Djeutcha Djeumen | Managing Director | - | +237691603325\nEloge Nzegang | Sales Executive | - | +237699596577\n通用 | - | cameroon@hentges.eu | -"
    },
    {
        "recordId":  "recvnigYEzx6mW",
        "companyName":  "SPIE Energy Poland S.A.",
        "country":  "波兰",
        "website":  "https://spie-energypoland.pl/",
        "existingEmail":  "energypoland@spie.com",
        "contactsCard":  "通用 | - | energypoland@spie.com | -\nLeszek Goli | President of Management Board (CEO) | - | -\nRafał Okoński | Commercial Director | - | -"
    },
    {
        "recordId":  "recvnicuhLEhZq",
        "companyName":  "Alta Vision (Pvt) Ltd (AVS)",
        "country":  "斯里兰卡",
        "website":  "https://altavision.lk",
        "existingEmail":  "info@altavision.lk",
        "contactsCard":  "Rachitha Muthukumarana | Group Chief Executive (Founder) | - | -\nUditha Meththananda | Electrical Engineer | - | -\n通用 | - | info@altavision.lk | -\n通用 | - | matara@altavision.lk | -"
    },
    {
        "recordId":  "recvnicJcO59Zs",
        "companyName":  "Saraya Trading Group",
        "country":  "约旦",
        "website":  "https://www.saraya-group.co",
        "existingEmail":  "info@adawat.net",
        "contactsCard":  "通用 | - | info@adawat.net | +962792079250"
    },
    {
        "recordId":  "recvnig2wHu4eT",
        "companyName":  "AUDAX S.A.",
        "country":  "秘鲁",
        "website":  "https://www.audax.com.pe",
        "existingEmail":  "ventas@audax.com.pe",
        "contactsCard":  "通用 | - | ventas@audax.com.pe | -"
    },
    {
        "recordId":  "recvnicJcOsSD9",
        "companyName":  "Gulf Energy Savings \u0026 Service Company LLC (Gulf ESSCO)",
        "country":  "阿曼",
        "website":  "https://gulfessco.com",
        "existingEmail":  "admin@gulfessco.com",
        "contactsCard":  "Eng. Ibrahim Said Al Sahib | General Manager / Leader | - | -\n通用 | - | admin@gulfessco.com | -"
    },
    {
        "recordId":  "recvnig2wHME0Y",
        "companyName":  "PowerChina Ltd. Agencia en Chile",
        "country":  "智利",
        "website":  "https://en.powerchina.cn",
        "existingEmail":  "-",
        "contactsCard":  "Óscar Ramírez Andrade | Gerente de Contratos EPC | - | -\nJuan Carlos Silva Avalos | Jefe de Recursos Humanos | - | -\n通用 | - | - | -"
    },
    {
        "recordId":  "recvnig2wHljSB",
        "companyName":  "KvLux Materiais Elétricos Média e Alta Tensão",
        "country":  "巴西",
        "website":  "https://www.kvlux.com.br",
        "existingEmail":  "contato@kvlux.com.br",
        "contactsCard":  "通用 | - | contato@kvlux.com.br | +55 11 99156-8380\n通用 | - | vendas@kvlux.com.br | -"
    },
    {
        "recordId":  "recvnik6IxmYYq",
        "companyName":  "Unitech.tj",
        "country":  "塔吉克斯坦",
        "website":  "https://unitech.tj",
        "existingEmail":  "sales@unitech.tj",
        "contactsCard":  "通用 | - | sales@unitech.tj | -"
    },
    {
        "recordId":  "recvnik6IxRRH4",
        "companyName":  "OJSC Shabaqahoi Intiqoli Barq (SIB) — 塔吉克斯坦国家输电网运营商",
        "country":  "塔吉克斯坦",
        "website":  "https://shib.tj",
        "existingEmail":  "info@shib.tj",
        "contactsCard":  "Mirzo Mahmudzoada | 总经理 | - | -\n通用 | - | info@shib.tj | -"
    },
    {
        "recordId":  "recvnigYEzRVq3",
        "companyName":  "Nobel Electric LLC (Nobel ELEKTRİK MMC)",
        "country":  "阿塞拜疆",
        "website":  "https://nobelelektrik.az",
        "existingEmail":  "nobelelektrik@gmail.com",
        "contactsCard":  "Alqış Rəcəbov | Sales Manager | - | -\nÖmer Günay | Service Manager | - | -\n通用 | - | nobelelektrik@gmail.com | -\n通用(Bakhtiyar) | - | bakhtiyar@nobelelektrik.az | -"
    },
    {
        "recordId":  "recvninCcwg9vz",
        "companyName":  "Transformadores Miron (Electromecánica Brenta SA)",
        "country":  "阿根廷",
        "website":  "https://miron.com.ar",
        "existingEmail":  "ventas@miron.com.ar",
        "contactsCard":  "Federico Cinelli | Gerente de Planta (厂长) | - | -\nDaniela Lobo | Subgerente de RRHH | - | -\n通用 | - | ventas@miron.com.ar | +54 9 11 3799-2780\n通用 | - | info@miron.com.ar | -\n通用 | - | transformadores@novamiron.com.ar | -"
    },
    {
        "recordId":  "recvnig2wHTjmS",
        "companyName":  "TECKSA Transformadores",
        "country":  "墨西哥",
        "website":  "https://www.tecksa.com.mx",
        "existingEmail":  "ventas@tecksa.com.mx",
        "contactsCard":  "通用 | - | ventas@tecksa.com.mx | +52 461 180 8107\n通用 | - | atencionaclientes@tecksa.com.mx | -"
    },
    {
        "recordId":  "recvnirsSUG74F",
        "companyName":  "AL RAIED GROUP OF COMPANIES (شركة الرائد للطاقة والاتصالات)",
        "country":  "利比亚",
        "website":  "https://raiedgroup.com",
        "existingEmail":  "info@raiedgroup.com",
        "contactsCard":  "通用 | - | info@raiedgroup.com | -"
    },
    {
        "recordId":  "recvnicJcOIABs",
        "companyName":  "Al-Noor Company for Electrical Services Ltd. (NES)",
        "country":  "伊拉克",
        "website":  "https://www.alnoor-iq.com",
        "existingEmail":  "info@alnoor-iq.com",
        "contactsCard":  "通用 | - | info@alnoor-iq.com | -"
    },
    {
        "recordId":  "recvnik6IxgBCm",
        "companyName":  "Рушди Энергетика, ООО",
        "country":  "塔吉克斯坦",
        "website":  "",
        "existingEmail":  "",
        "contactsCard":  "Розыков Абдукарим Чамилович | 总经理 | - | -"
    },
    {
        "recordId":  "recvnhxt0zS3uF",
        "companyName":  "Aklab Nigeria Limited",
        "country":  "尼日利亚",
        "website":  "http://www.aklabengineering.com",
        "existingEmail":  "info@aklabengineering.com",
        "contactsCard":  "Olusola Okunade | Owner / Managing Director | - | -\nFestus Obi | Manager, Contract | - | -\nOlusola Joseph | Project Engineer | - | -\n通用 | - | info@aklabengineering.com | -"
    },
    {
        "recordId":  "recvni8IRJuU2D",
        "companyName":  "PT PLN Nusantara Power Construction",
        "country":  "印度尼西亚",
        "website":  "https://www.plnnpc.com",
        "existingEmail":  "info@plnnpc.com",
        "contactsCard":  "通用 | - | info@plnnpc.com | -"
    },
    {
        "recordId":  "recvnig2wHpmO2",
        "companyName":  "Sonepar Perú",
        "country":  "秘鲁",
        "website":  "https://www.sonepar.pe",
        "existingEmail":  "ventas@sonepar.pe",
        "contactsCard":  "François Brun | CEO/Gerente General | - | -\nAna Maria Flores Fernandez | CFO/Gerente Financiero y Administrativo | - | -\nReynaldo Q. | Key Account Manager - Proyectos | - | -\nJames Campomani | Product Manager - Energía | - | -\n通用 | - | ventas@sonepar.pe | +51 941709999"
    },
    {
        "recordId":  "recvnik6IxACjn",
        "companyName":  "ТЕХНОПРОМ Кыргызстан",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://technoprom.kg",
        "existingEmail":  "zakaz@technoprom.kg",
        "contactsCard":  "通用 | - | zakaz@technoprom.kg | +77478279883"
    },
    {
        "recordId":  "recvnicuhLEzPU",
        "companyName":  "ABC Transformers Private Limited",
        "country":  "印度",
        "website":  "https://www.abctransformers.in",
        "existingEmail":  "info@abctransformers.in",
        "contactsCard":  "通用 | - | info@abctransformers.in | +919958904598"
    },
    {
        "recordId":  "recvni9FGqhY4S",
        "companyName":  "KGC Electricals",
        "country":  "加纳",
        "website":  "https://kgcelectricals.com",
        "existingEmail":  "info@kgcelectricals.com",
        "contactsCard":  "通用 | - | info@kgcelectricals.com | +971565473877"
    },
    {
        "recordId":  "recvnicJcOLW6A",
        "companyName":  "Prime Electrical Contracting Co. LLC",
        "country":  "阿联酋",
        "website":  "https://www.primeeleuae.com",
        "existingEmail":  "primeele@primeeleuae.ae",
        "contactsCard":  "Harish Chander Chhimwal | Managing Director | - | -\n通用 | - | primeele@primeeleuae.ae | -"
    },
    {
        "recordId":  "recvnilDYudRNd",
        "companyName":  "Eiffage Énergie Systèmes Sénégal",
        "country":  "塞内加尔",
        "website":  "https://www.eiffage.sn",
        "existingEmail":  "contact@eiffage.sn",
        "contactsCard":  "Florian BRADU | Responsable d\u0027agence | - | -\n通用 | - | contact@eiffage.sn | -"
    },
    {
        "recordId":  "recvni9FGqTBwa",
        "companyName":  "Gesto-Energia S.A. (Gesto Energy)",
        "country":  "安哥拉",
        "website":  "https://gestoenergy.com",
        "existingEmail":  "info@gestoenergy.com",
        "contactsCard":  "通用 | - | info@gestoenergy.com | -"
    },
    {
        "recordId":  "recvnigYEzDxtd",
        "companyName":  "LK Energy Group LLC",
        "country":  "乌克兰",
        "website":  "https://lk-energy.com.ua",
        "existingEmail":  "info@lk-energy.com.ua",
        "contactsCard":  "通用 | - | info@lk-energy.com.ua | -"
    },
    {
        "recordId":  "recvni9FGqDFq8",
        "companyName":  "COMATEL",
        "country":  "安哥拉",
        "website":  "https://comatel.co.ao",
        "existingEmail":  "comatel@visabeira.co.ao",
        "contactsCard":  "通用 | - | comatel@visabeira.co.ao | -"
    },
    {
        "recordId":  "recvnicuhLLXUF",
        "companyName":  "Maruti Sales Corporation",
        "country":  "印度",
        "website":  "https://www.marutisalescorporation.net/",
        "existingEmail":  "-",
        "contactsCard":  "Ashok Deendayal Sarda | CEO/Proprietor | - | -\n通用 | - | - | -"
    },
    {
        "recordId":  "recvnhxt0za7V8",
        "companyName":  "Nova Transformer Services Ltd",
        "country":  "尼日利亚",
        "website":  "https://www.novatransformer.com.ng",
        "existingEmail":  "info@novatransformer.com.ng",
        "contactsCard":  "通用 | - | info@novatransformer.com.ng | +2348037413991"
    },
    {
        "recordId":  "recvnig2wHvhvJ",
        "companyName":  "Abengoa Perú S.A.",
        "country":  "秘鲁",
        "website":  "http://www.abengoa.pe",
        "existingEmail":  "abengoa@abengoa.com",
        "contactsCard":  "通用 | - | abengoa@abengoa.com | -"
    },
    {
        "recordId":  "recvnigYEzOIPL",
        "companyName":  "Çalık Enerji",
        "country":  "格鲁吉亚",
        "website":  "https://www.calikenerji.com",
        "existingEmail":  "info@calikenerji.com",
        "contactsCard":  "通用 | - | info@calikenerji.com | -"
    },
    {
        "recordId":  "recvnicJcOn41N",
        "companyName":  "ALTCOM Iraq",
        "country":  "伊拉克",
        "website":  "https://altcom-iraq.com",
        "existingEmail":  "",
        "contactsCard":  "通用 | - | info@altcom-iraq.com | -"
    },
    {
        "recordId":  "recvnig2wH1Ngm",
        "companyName":  "EPM - Empresa Paranaense de Montagens",
        "country":  "巴西",
        "website":  "https://epminstalacoes.com.br",
        "existingEmail":  "contato@epminstalacoes.com.br",
        "contactsCard":  "Carlos Dobrovolski | Diretor Executivo | - | -\nGuilherme Mozelli | Gerente de Equipamento para Subestação | - | -\nLuiz Felipe Eich | Gerente de Obras | - | -\n通用 | - | contato@epminstalacoes.com.br | -"
    },
    {
        "recordId":  "recvnigYEzidBG",
        "companyName":  "ASTAT Sp. z o.o.",
        "country":  "波兰",
        "website":  "https://astat.pl",
        "existingEmail":  "info@astat.pl",
        "contactsCard":  "通用 | - | info@astat.pl | -\n通用(HR) | - | hr@astat.pl | -"
    },
    {
        "recordId":  "recvni8IRJnkxF",
        "companyName":  "Greenergy (Thailand) Co., Ltd.",
        "country":  "泰国",
        "website":  "https://www.greenergythailand.com",
        "existingEmail":  "sales@greenergythailand.com",
        "contactsCard":  "通用 | - | sales@greenergythailand.com | -"
    },
    {
        "recordId":  "recvnirsSUrhAA",
        "companyName":  "KAHRAKIB SPA",
        "country":  "阿尔及利亚",
        "website":  "https://www.kahrakib.dz",
        "existingEmail":  "contact-kahrakib@kahrakib.dz",
        "contactsCard":  "Slimane Haioun | PDG (Président-Directeur Général) | - | -\n通用 | - | contact-kahrakib@kahrakib.dz | -\n通用(Oran分部) | - | dte-kahrakib@kahrakib.dz | -"
    },
    {
        "recordId":  "recvnig2wHWJ5s",
        "companyName":  "EDEMCO S.A.S.",
        "country":  "哥伦比亚",
        "website":  "https://edemco.co",
        "existingEmail":  "info@edemco.co",
        "contactsCard":  "Gloria Herrera García | Supply Manager | - | -\nJosé Pablo Jaramillo Carvajal | CEO/Director Ejecutivo | - | -\n通用 | - | info@edemco.co | -"
    },
    {
        "recordId":  "recvnig2wHg3xB",
        "companyName":  "Eletrosul Distribuidora Ltda",
        "country":  "巴西",
        "website":  "https://www.eletrosul.com.br",
        "existingEmail":  "atendimento@eletrosul.com.br",
        "contactsCard":  "Valdecir da Luz Barcelos | Sócio-administrador | - | -\nSirlene Ines da Costa Barcelos | Sócia | - | -\nGabriel Barcelos | Sócio | - | -\n通用 | - | atendimento@eletrosul.com.br | 45999730222"
    },
    {
        "recordId":  "recvnicJcOE0Ht",
        "companyName":  "Service Energy",
        "country":  "伊拉克",
        "website":  "https://www.serviceenergy-iq.com",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnigYEzLb1p",
        "companyName":  "ACP International Trade – ACP Danışmanlık ve Ticaret Ltd. Şti.",
        "country":  "土耳其",
        "website":  "https://www.acptrade.com",
        "existingEmail":  "info@acptrade.com",
        "contactsCard":  "通用 | - | info@acptrade.com | -"
    },
    {
        "recordId":  "recvnhxt0zTzY3",
        "companyName":  "Tristar Electrical",
        "country":  "南非",
        "website":  "https://tristarelectrical.co.za/",
        "existingEmail":  "info@tristarelectrical.co.za",
        "contactsCard":  "Denzyl Khourie | Chief Group Operating Officer (Delux Holding/Tristar Electrical) | - | -\n通用 | - | info@tristarelectrical.co.za | -"
    },
    {
        "recordId":  "recvnicJcOOQn9",
        "companyName":  "Green Sources Investment (GSI)",
        "country":  "约旦",
        "website":  "https://www.gsi.jo",
        "existingEmail":  "info@gsi.jo",
        "contactsCard":  "Maher Elfarraj | Chairman | - | -\nAhmad Al-Obaisi | General Manager | - | -\nMohammad Hunity | Procurement Manager | - | -\nMalik Alabadi | Project Manager | - | -\n通用 | - | info@gsi.jo | -"
    },
    {
        "recordId":  "recvnirsSUnfPV",
        "companyName":  "Industrial Electrical Projects Co. (IEPC)",
        "country":  "科威特",
        "website":  "https://www.iep-kw.com",
        "existingEmail":  "info@iep-kw.com",
        "contactsCard":  "通用 | - | info@iep-kw.com | -\nMostafa Elsayed | Procurement and Material Control Manager | - | -"
    },
    {
        "recordId":  "recvnigYEz19uA",
        "companyName":  "Sakhhydroenergomsheni JSC (SAKHYDRO)",
        "country":  "格鲁吉亚",
        "website":  "http://www.sakhydro.ge",
        "existingEmail":  "info@sakhydro.ge",
        "contactsCard":  "通用 | - | info@sakhydro.ge | -"
    },
    {
        "recordId":  "recvnirsSUTLCU",
        "companyName":  "SARL Senia Électrique",
        "country":  "阿尔及利亚",
        "website":  "https://seniadz.net/",
        "existingEmail":  "info@seniadz.net",
        "contactsCard":  "通用 | - | info@seniadz.net | -"
    },
    {
        "recordId":  "recvni8IRJbyqV",
        "companyName":  "PT. Hikmah Jaya Sentosa",
        "country":  "印度尼西亚",
        "website":  "https://www.hikmahjayasentosa.co.id",
        "existingEmail":  "marketing1@hikmahjayasentosa.com",
        "contactsCard":  "Eko Budiyono | Sales | - | +62 812 1314 8788\nRahmat Khaidir | Sales | - | +62 812 8396 8279\n通用 | - | marketing1@hikmahjayasentosa.com | -\n通用 | - | marketing2@hikmahjayasentosa.com | -"
    },
    {
        "recordId":  "recvnirsSUqCer",
        "companyName":  "Energy Solutions Company Kuwait",
        "country":  "科威特",
        "website":  "https://www.energysolutionskwt.com",
        "existingEmail":  "Info@energysolutionskwt.com",
        "contactsCard":  "通用 | - | Info@energysolutionskwt.com | -"
    },
    {
        "recordId":  "recvnigYEzNWT1",
        "companyName":  "GlobeCore",
        "country":  "乌克兰",
        "website":  "https://globecore.com",
        "existingEmail":  "info@globecore.com",
        "contactsCard":  "通用 | - | info@globecore.com | -"
    },
    {
        "recordId":  "recvnik6Ix3bx2",
        "companyName":  "ОАО «ОРЕМИ» (OREMI — Электрический Торговый Дом)",
        "country":  "吉尔吉斯斯坦",
        "website":  "http://www.oremi.kg",
        "existingEmail":  "oremi@mail.ru",
        "contactsCard":  "Курманбеков Улукбек Каныбекович | Директор | - | -\n通用 | - | oremi@mail.ru | -\n通用 | - | oremi@elcat.kg | -"
    },
    {
        "recordId":  "recvni8IRJuLPq",
        "companyName":  "Direct Electrix Equipment Corporation",
        "country":  "菲律宾",
        "website":  "https://www.directelectrix.com",
        "existingEmail":  "deec.salesinfo@directelectrix.com",
        "contactsCard":  "通用 | - | deec.salesinfo@directelectrix.com | -"
    },
    {
        "recordId":  "recvni8IRJ4WlI",
        "companyName":  "ElecSys Power (EPC) Corporation",
        "country":  "菲律宾",
        "website":  "https://www.elecsyspower.com",
        "existingEmail":  "inquiries@elecsyspower.com",
        "contactsCard":  "Alberto A. Pacoli | President \u0026 General Manager | - | -\nErwin P. Ignacio | Head, Engineering and Technical Support | - | -\nReden R. Vasquez | Head, Sales and Marketing | - | -\n通用 | - | inquiries@elecsyspower.com | -"
    },
    {
        "recordId":  "recvnilDYuB1SX",
        "companyName":  "Electric World PLC",
        "country":  "埃塞俄比亚",
        "website":  "http://www.electricworldethio.com",
        "existingEmail":  "electric.world@ethionet.et",
        "contactsCard":  "通用 | - | electric.world@ethionet.et | -"
    },
    {
        "recordId":  "recvnig2wHtiEG",
        "companyName":  "Sacyr Industrial Chile SpA",
        "country":  "智利",
        "website":  "https://sacyrinfraestructuras.com/en/sacyr-industrial",
        "existingEmail":  "",
        "contactsCard":  "Santiago García Cedrún | Director de país (Country Director) | - | -\nEnrique Alcalde Ross | Contratación - Obra Civil (Procurement) | - | -\nSergio Vega Pérez | Aprovisionamiento (Supply Chain) | - | -\n通用 | - | +56 22 355 68 00 (电话) | -"
    },
    {
        "recordId":  "recvnig2wH6q6S",
        "companyName":  "RTE DE MEXICO S.A. DE C.V.",
        "country":  "墨西哥",
        "website":  "https://rte.mx",
        "existingEmail":  "ventas@rte.mx",
        "contactsCard":  "通用 | - | ventas@rte.mx | +52 81 4170 0269\n通用 | - | ventas@gruporte.com | +52 81 2617 0027"
    },
    {
        "recordId":  "recvninCcwpWAv",
        "companyName":  "INATRA – Industria Andina de Transformadores S.A.",
        "country":  "厄瓜多尔",
        "website":  "https://inatra.com",
        "existingEmail":  "ventas@inatra.com",
        "contactsCard":  "通用 | - | ventas@inatra.com | +593992309723"
    },
    {
        "recordId":  "recvnig2wH2fPE",
        "companyName":  "Pacto EPC (Pacto Energia)",
        "country":  "巴西",
        "website":  "https://pactoenergia.com.br",
        "existingEmail":  "contato@pactoenergia.com.br",
        "contactsCard":  "Rodrigo Pedroso | CEO / Founder | - | -\n通用 | - | contato@pactoenergia.com.br | +55 (11) 91379-0409"
    },
    {
        "recordId":  "recvnicJcOOJFM",
        "companyName":  "EEMAD",
        "country":  "阿曼",
        "website":  "https://www.eemad.com",
        "existingEmail":  "-",
        "contactsCard":  "Shahadat Hossain | Operations Project Manager | - | -\nMuwada al-Araimi | Supervising Site Engineer / Electrical Engineer | - | -"
    },
    {
        "recordId":  "recvnilDYusgmR",
        "companyName":  "S2E – Sahel Energies Equipements",
        "country":  "塞内加尔",
        "website":  "https://s2e.sn",
        "existingEmail":  "s2e@s2e.sn",
        "contactsCard":  "通用 | - | s2e@s2e.sn | -"
    },
    {
        "recordId":  "recvnicuhL2HU2",
        "companyName":  "AB Power Engineering Ltd.",
        "country":  "孟加拉国",
        "website":  "https://www.abpowerbd.com",
        "existingEmail":  "[email protected]",
        "contactsCard":  "Md. Mahbub Rahman | CEO | - | -\nEngr. Md. Anisuzzaman | Managing Director | - | -\nMd. Nazmul Hasan Bablu | Asst. General Manager (Supply \u0026 Procurement) | - | -\nEngr. Al-Mahfuz | Asst. General Manager (Marketing) | - | -\n通用 | - | [email protected] | +8801755570366"
    },
    {
        "recordId":  "recvnigYEzOO7J",
        "companyName":  "Kontrolmatik Technologies",
        "country":  "土耳其",
        "website":  "https://www.kontrolmatik.com",
        "existingEmail":  "info@kontrolmatik.com",
        "contactsCard":  "通用 | - | info@kontrolmatik.com | -\nSami Aslanhan | CEO / Board Chairman | - | -\nYesim Danayildirim | Procurement Specialist | - | -\nResul Türkoğlu | Senior Procurement Engineer | - | -\nSamet Ozbulak | Senior Procurement Engineer | - | -"
    },
    {
        "recordId":  "recvnirsSUA14u",
        "companyName":  "Al Haroj Electric (الهروج للالكترونيات)",
        "country":  "利比亚",
        "website":  "https://alharoj.com",
        "existingEmail":  "info@haroj.com",
        "contactsCard":  "通用 | - | info@haroj.com | -"
    },
    {
        "recordId":  "recvni9FGqpZew",
        "companyName":  "VISIONAIR TECH (Visionair Maroc)",
        "country":  "摩洛哥",
        "website":  "https://visionair.ma",
        "existingEmail":  "contact@visionair.ma",
        "contactsCard":  "Rabii Luaf | gérant (法人/总经理) | - | -\n通用 | - | contact@visionair.ma | -"
    },
    {
        "recordId":  "recvnilDYuc3xe",
        "companyName":  "Actemium Cameroun / Omexom Cameroun (Cegelec SA – VINCI Energies)",
        "country":  "喀麦隆",
        "website":  "https://www.omexom.com/implantations/cameroon/",
        "existingEmail":  "cameroun@omexom.com",
        "contactsCard":  "Jean-Philippe Gadene | Directeur Général (Cegelec Cameroun / VINCI Energies) | - | -\n通用 | - | cameroun@omexom.com | -"
    },
    {
        "recordId":  "recvni8IRJw7dH",
        "companyName":  "RB Velasco Power Systems Company",
        "country":  "菲律宾",
        "website":  "https://www.rbvelascopowersystems.com",
        "existingEmail":  "admin@rbvelasco.com",
        "contactsCard":  "Rogelio B. Velasco | President | - | -\n通用 | - | admin@rbvelasco.com | -\n通用 | - | sales@rbvelasco.com | -\n通用 | - | info@rbvelasco.com | -"
    },
    {
        "recordId":  "recvnik6Ixkr0P",
        "companyName":  "ATAR ENERGY ООО (официальный дистрибьютор IEK)",
        "country":  "吉尔吉斯斯坦",
        "website":  "",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvninCcwNvvo",
        "companyName":  "Grupo Elecnor",
        "country":  "巴拿马",
        "website":  "https://www.grupoelecnor.com",
        "existingEmail":  "elecnor@elecnor.com",
        "contactsCard":  "Jean Carlos Olmos | Project Manager | - | -\n通用 | - | elecnor@elecnor.com | -"
    },
    {
        "recordId":  "recvnicJcOJnt9",
        "companyName":  "Emirates Transformer \u0026 Switchgear Limited (ETS)",
        "country":  "阿联酋",
        "website":  "https://www.emiratestransformer.com",
        "existingEmail":  "info@emiratestransformer.ae",
        "contactsCard":  "通用 | - | info@emiratestransformer.ae | -"
    },
    {
        "recordId":  "recvnicuhLAqnV",
        "companyName":  "Energypac Engineering Limited",
        "country":  "孟加拉国",
        "website":  "https://energypac.com.bd",
        "existingEmail":  "marketing@energypac.com.bd",
        "contactsCard":  "通用 | - | marketing@energypac.com.bd | +8801777781188\n通用 | - | info@energypac.com.bd | -"
    },
    {
        "recordId":  "recvni9FGqGrzG",
        "companyName":  "IGE Industrie (Ivoire Génie Electrique Industriel)",
        "country":  "科特迪瓦",
        "website":  "https://ivoirege-industrie.ci/",
        "existingEmail":  "info@ivoirege-industrie.ci",
        "contactsCard":  "通用 | - | info@ivoirege-industrie.ci | -"
    },
    {
        "recordId":  "recvni8IRJzy4x",
        "companyName":  "Thai Son Bac Electric Equipment Trading Company Limited",
        "country":  "越南",
        "website":  "https://www.thaisonbac.com.vn",
        "existingEmail":  "vanphong@thaisonbac.com.vn",
        "contactsCard":  "通用 | - | vanphong@thaisonbac.com.vn | -\n通用 | - | tsb@thaisonbac.com.vn | -\nTran Anh Minh | Key Contact | - | -\nTu Bui | Sales Manager | - | -"
    },
    {
        "recordId":  "recvnicJcO0INF",
        "companyName":  "Al Budoor Transformers",
        "country":  "阿联酋",
        "website":  "https://www.albudoortransformers.com",
        "existingEmail":  "info@albudoortransformers.com",
        "contactsCard":  "通用 | - | info@albudoortransformers.com | -"
    },
    {
        "recordId":  "recvnig2wHzDsN",
        "companyName":  "Importadora y Distribuidora TASCO CHILE LTDA.",
        "country":  "智利",
        "website":  "https://tascochile.cl",
        "existingEmail":  "ventasweb@tascochile.cl",
        "contactsCard":  "Gonzalo Fuentes Cid | Gerente General | - | -\nMathieu Bergk Cortes | Jefe de Logística | - | -\n通用 | - | ventasweb@tascochile.cl | -\n通用 | - | postventa@tascochile.cl | -\n通用 | - | logistica@tascochile.cl | -\n通用 | - | datos@tascochile.cl | +56942686248"
    },
    {
        "recordId":  "recvni9FGqZ9Kh",
        "companyName":  "Jet Energy",
        "country":  "摩洛哥",
        "website":  "https://www.jetenergy.ma",
        "existingEmail":  "contact@jetenergy.ma",
        "contactsCard":  "通用 | - | contact@jetenergy.ma | -"
    },
    {
        "recordId":  "recvnig2wHz7a8",
        "companyName":  "Sonepar Chile S.A.",
        "country":  "智利",
        "website":  "https://sonepar.cl/",
        "existingEmail":  "contacto.ventas@sonepar.cl",
        "contactsCard":  "通用 | - | contacto.ventas@sonepar.cl | -\nAbraham Puerta | Gerente General | - | -\nNicolas Arata | Planning and Procurement Manager | - | -"
    },
    {
        "recordId":  "recvni8IRJABw4",
        "companyName":  "EPC Synergy Sdn Bhd",
        "country":  "马来西亚",
        "website":  "https://epcsynergysb.com/",
        "existingEmail":  "epcsynergy@gmail.com",
        "contactsCard":  "通用 | - | epcsynergy@gmail.com | -\nIr. Azman Bujang | Managing Director | - | -"
    },
    {
        "recordId":  "recvnirsSUihib",
        "companyName":  "Al-Mashal Company (شركة المشال للمواد الكهربائية)",
        "country":  "利比亚",
        "website":  "https://almashal.ly/en/",
        "existingEmail":  "info@Almoshel.ly",
        "contactsCard":  "通用 | - | info@Almoshel.ly | +218914368088"
    },
    {
        "recordId":  "recvnicuhLNEik",
        "companyName":  "Assidua Technologies (Pvt) Ltd",
        "country":  "斯里兰卡",
        "website":  "https://www.assiduatech.lk",
        "existingEmail":  "info@assiduaonline.com",
        "contactsCard":  "Mr. R. Sadishkumar | Founder \u0026 Director | - | -\nPradeep Bogahawatte | CEO | - | -\nVickum Perera | Head of Marketing | - | -\n通用 | - | info@assiduaonline.com | +94774436867\n通用 | - | marketing@assiduaonline.com | -"
    },
    {
        "recordId":  "recvnirsSUTEdQ",
        "companyName":  "Abnaa Al-Shaery Company for Importing Electrical Materials (شركة أبناء الشاعري لاستيراد المواد الكهربائية والكوابل والأسلاك)",
        "country":  "利比亚",
        "website":  "https://www.alshaery.com",
        "existingEmail":  "info@alshaery.com",
        "contactsCard":  "通用 | - | info@alshaery.com | +218915498009"
    },
    {
        "recordId":  "recvni9FGqZcLg",
        "companyName":  "Electric Link Pan Africa Limited",
        "country":  "肯尼亚",
        "website":  "https://www.electriclink.co.ke/",
        "existingEmail":  "sales@electriclink.co.ke",
        "contactsCard":  "通用 | - | sales@electriclink.co.ke | -"
    },
    {
        "recordId":  "recvnirsSUZX9D",
        "companyName":  "Alghanim International General Trading \u0026 Contracting Co. WLL",
        "country":  "科威特",
        "website":  "https://www.falghanim.com",
        "existingEmail":  "construction@falghanim.com",
        "contactsCard":  "Nawaf Alghanim | Procurement Manager | - | -\n通用 | - | construction@falghanim.com | -\n通用 | - | info@falghanim.com | -"
    },
    {
        "recordId":  "recvnik6IxgcIq",
        "companyName":  "НУРИ АСР, КҶ",
        "country":  "塔吉克斯坦",
        "website":  "",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvni9FGqz1q9",
        "companyName":  "DMEIB SARL (Distribution de Matériel Électrique Industriel et Bâtiment)",
        "country":  "科特迪瓦",
        "website":  "https://dmeibelectric.com",
        "existingEmail":  "dmeibci@dmeib.com",
        "contactsCard":  "Jean Maurice IBRAHIM | Directeur Général | - | -\nRosine Djedou | Manager Commercial | - | -\nBenedicte Ando Amoi | Assistant Commercial | - | -\n通用 | - | dmeibci@dmeib.com | -\n通用 | - | sce.commercial@dmeib.com | -\n通用 | - | t.kalou@dmeib.com | -"
    },
    {
        "recordId":  "recvni8IRJ7mxH",
        "companyName":  "PT Indopower International (IPI)",
        "country":  "印度尼西亚",
        "website":  "https://indopowerinternational.co.id",
        "existingEmail":  "info@indopowerinternational.co.id",
        "contactsCard":  "Dr. Ir. Harun Al Rosyid | President Director (COE) | - | -\n通用 | - | info@indopowerinternational.co.id | -"
    },
    {
        "recordId":  "recvninCcw8S8N",
        "companyName":  "Ingenia S.A.",
        "country":  "阿根廷",
        "website":  "https://ingeniasa.com.ar",
        "existingEmail":  "ingenia@ingeniasa.com.ar",
        "contactsCard":  "通用 | - | ingenia@ingeniasa.com.ar | -"
    },
    {
        "recordId":  "recvni8IRJnN2x",
        "companyName":  "Tirathai Public Company Limited",
        "country":  "泰国",
        "website":  "https://www.tirathai.co.th",
        "existingEmail":  "export@tirathai.co.th",
        "contactsCard":  "通用 | 本地销售 | marketing@tirathai.co.th | -\n通用 | 出口销售 | export@tirathai.co.th | -\n通用 | 服务中心 | service@tirathai.co.th | -"
    },
    {
        "recordId":  "recvninCcwP3mE",
        "companyName":  "TecniEléctrica Ingeniería",
        "country":  "厄瓜多尔",
        "website":  "https://www.tecnielectrica.com.ec",
        "existingEmail":  "info@tecnielectrica.com.ec",
        "contactsCard":  "Jacinto Carrillo | Gerente General | - | -\nIsrael Zhune | Jefe de Proyectos | - | -\n通用 | - | info@tecnielectrica.com.ec | -"
    },
    {
        "recordId":  "recvnicuhL3tRb",
        "companyName":  "POWERtrac Group",
        "country":  "孟加拉国",
        "website":  "https://www.powertrac-bd.com",
        "existingEmail":  "info@powertrac-bd.com",
        "contactsCard":  "Engr. Utpal Kumar Das | Managing Director | - | -\nEngr. Joy Aditya | Deputy General Manager (Factory) | - | -\n通用 | - | info@powertrac-bd.com | -"
    },
    {
        "recordId":  "recvnigYEzbrQZ",
        "companyName":  "ELEKTRA Grzegorz Wrona",
        "country":  "波兰",
        "website":  "https://transformatory.opole.pl",
        "existingEmail":  "transformatory@republika.pl",
        "contactsCard":  "Grzegorz Wrona | 业主/Owner | - | -\n通用 | - | transformatory@republika.pl | -\n通用 | - | elektra@transformatory.opole.pl | -"
    },
    {
        "recordId":  "recvnirsSUm3XH",
        "companyName":  "شركة النخبة للهندسة والإنشاء العام (Elite Engineering for General Construction – Al-Nokhbah)",
        "country":  "利比亚",
        "website":  "https://alnokhbah.com.ly",
        "existingEmail":  "info@alnokhbah.com.ly",
        "contactsCard":  "通用 | - | info@alnokhbah.com.ly | -"
    },
    {
        "recordId":  "recvnicJcObB3L",
        "companyName":  "Nashwan for Energy Solutions",
        "country":  "约旦",
        "website":  "https://www.nashwanre.com",
        "existingEmail":  "info@nashwanre.com",
        "contactsCard":  "Eng. Mohammad Nehad Nashwan | CEO | - | -\nEng. Ahmad Al-Qadi | General Manager | - | -\nEng. Mohammad ALHalaika | Project Manager | - | -\n通用 | - | info@nashwanre.com | -"
    },
    {
        "recordId":  "recvnig2wH4z48",
        "companyName":  "COPOWER LTDA",
        "country":  "哥伦比亚",
        "website":  "https://copower.com.co",
        "existingEmail":  "info@copower.com.co",
        "contactsCard":  "Hernán Andrés García Hernández | Gerente Comercial | - | -\n通用 | - | info@copower.com.co | -"
    },
    {
        "recordId":  "recvni8IRJwh1K",
        "companyName":  "PT Rekadaya Elektrika",
        "country":  "印度尼西亚",
        "website":  "https://rekadaya.co.id",
        "existingEmail":  "info@rekadaya.co.id",
        "contactsCard":  "通用 | - | info@rekadaya.co.id | -"
    },
    {
        "recordId":  "recvni8IRJPg2q",
        "companyName":  "Vietnam Electric Construction Joint Stock Corporation (VNECO)",
        "country":  "越南",
        "website":  "https://vneco.com.vn",
        "existingEmail":  "info@vneco.vn",
        "contactsCard":  "通用 | - | info@vneco.vn | -\nMr. Quang | 联系人 | - | -"
    },
    {
        "recordId":  "recvnig2wH82dJ",
        "companyName":  "Elecnor México, S.A. de C.V.",
        "country":  "墨西哥",
        "website":  "https://www.elecnor.mx",
        "existingEmail":  "elecnormexico@elecnor.com",
        "contactsCard":  "Fernando Gil Marín | Country Manager | - | -\nMarco Antonio Fernández Espejel | Director de Proyecto | - | -\nMiguel Peñalver Velarde | Director Financiero y Administrativo | - | -\n通用 | - | elecnormexico@elecnor.com | -"
    },
    {
        "recordId":  "recvni9FGqJ6OW",
        "companyName":  "TEPCO Group (Technical Electricity \u0026 Power Company)",
        "country":  "埃及",
        "website":  "https://tepco-group.com",
        "existingEmail":  "info@tepcogroup.com",
        "contactsCard":  "通用 | - | info@tepcogroup.com | -\n通用 | - | marketing@tepcogroup.com | -\n通用 | - | sales@tepcogroup.com | -\n通用 | - | presales@tepcogroup.com | -\n通用 | - | aftersales@tepcogroup.com | -"
    },
    {
        "recordId":  "recvni9FGqGVtQ",
        "companyName":  "Services Merchandize Limited (SML Ghana)",
        "country":  "加纳",
        "website":  "https://smlghana.com",
        "existingEmail":  "sales@smlghana.com",
        "contactsCard":  "Vijay P. Gokaldas | CEO | - | -\n通用 | - | sales@smlghana.com | -"
    },
    {
        "recordId":  "recvnirsSUHSMT",
        "companyName":  "Al Kooheji Electrical Contractors \u0026 Construction W.L.L (KECC)",
        "country":  "巴林",
        "website":  "https://kecc.me",
        "existingEmail":  "info@kecc.me",
        "contactsCard":  "Mustafa Ebrahim Al Kooheji | CEO | - | -\n通用 | - | info@kecc.me | -"
    },
    {
        "recordId":  "recvnhHDSQ1Q01",
        "companyName":  "MEGA TRANS ENERGY. LTD",
        "country":  "乌兹别克斯坦",
        "website":  "https://megatransenergy.uz/",
        "existingEmail":  "info@megatransenergy.uz",
        "contactsCard":  "通用 | - | info@megatransenergy.uz | -\n通用 | - | megatransuz@mail.ru | -"
    },
    {
        "recordId":  "recvninCcw294w",
        "companyName":  "Vasile \u0026 Cía. S.A.C.I.",
        "country":  "阿根廷",
        "website":  "https://vasile.com.ar",
        "existingEmail":  "marketing@vasile.com.ar",
        "contactsCard":  "Matias Vasile | Director | - | -\n通用 | - | marketing@vasile.com.ar | -"
    },
    {
        "recordId":  "recvnirsSULB2Z",
        "companyName":  "Electron Qatar",
        "country":  "卡塔尔",
        "website":  "https://electronqatar.com",
        "existingEmail":  "sales@electronqatar.com",
        "contactsCard":  "通用 | - | sales@electronqatar.com | +974 3994-2201\nAbdullah Hedaya | Deputy Manager (Turkey Office) | - | +90 553 122 89 38\nYasir Beigh | Sales Engineer, Materials Trading | - | +974 3118 8363\nOmran Tabajou | Sales Engineer, Project Solutions | - | +974 7766 9523\nFarhan Saikat | Office \u0026 Finance Manager | - | +974 5094 2954\nSudeesh Janardanan | Division Incharge, Fire Safety \u0026 Security | - | +974 3994 4421\nMuhammad Umar Shafiq | Sales Executive | - | +974 3994 4413\nMuhammed Habib Ullah | Showroom Responsible | - | +974 3994 2201"
    },
    {
        "recordId":  "recvnirsSUgb7T",
        "companyName":  "Groupe Mahmoudi",
        "country":  "阿尔及利亚",
        "website":  "https://groupe-mahmoudi.com/",
        "existingEmail":  "plamenalgerie77@gmail.com",
        "contactsCard":  "通用 | - | plamenalgerie77@gmail.com | -\n通用 | - | eximatelsarl77@yahoo.fr | -"
    },
    {
        "recordId":  "recvnhxt0ztBhA",
        "companyName":  "Elsan Transformers Ltd",
        "country":  "尼日利亚",
        "website":  "https://www.elsantransformer.com.ng/",
        "existingEmail":  "sales@elsantransformer.com.ng",
        "contactsCard":  "通用 | - | sales@elsantransformer.com.ng | +2348033142634"
    },
    {
        "recordId":  "recvni9FGqMRfk",
        "companyName":  "GELEC INDUSTRIE SARL",
        "country":  "科特迪瓦",
        "website":  "https://gelecindustrie.net",
        "existingEmail":  "gelecindustrie@gmail.com",
        "contactsCard":  "通用 | - | gelecindustrie@gmail.com | -"
    },
    {
        "recordId":  "recvni8IRJLEyt",
        "companyName":  "LILAMA Corporation",
        "country":  "越南",
        "website":  "https://lilama.com.vn",
        "existingEmail":  "info@lilama.com.vn",
        "contactsCard":  "Nguyen Van Hung | President \u0026 CEO | - | -\n通用 | - | info@lilama.com.vn | -"
    },
    {
        "recordId":  "recvnicJcOrsLO",
        "companyName":  "Electrical Equipment Industries Company (ELICO Transformers)",
        "country":  "约旦",
        "website":  "https://elico-jo.com",
        "existingEmail":  "elico@elico-jo.com",
        "contactsCard":  "通用 | - | elico@elico-jo.com | -\n通用 | - | electric@wanadoo.jo | -"
    },
    {
        "recordId":  "recvni8IRJHNx3",
        "companyName":  "PT Omni Electrindo",
        "country":  "印度尼西亚",
        "website":  "https://omnielectrindo.com",
        "existingEmail":  "marketing@omnielectrindo.com",
        "contactsCard":  "通用 | - | marketing@omnielectrindo.com | -\n联系人1 | - | - | +6285876794734\n联系人2 | - | - | +6281234097072"
    },
    {
        "recordId":  "recvnig2wHQUHL",
        "companyName":  "Techint Ingeniería y Construcción (Techint México)",
        "country":  "墨西哥",
        "website":  "https://www.techint.com/es",
        "existingEmail":  "techint.mexico@techint.com.mx",
        "contactsCard":  "通用 | - | techint.mexico@techint.com.mx | -"
    },
    {
        "recordId":  "recvnilDYuwlZJ",
        "companyName":  "MKAK Trading PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://www.mkaktrading.com",
        "existingEmail":  "info@mkaktrading.com",
        "contactsCard":  "通用 | - | info@mkaktrading.com | -"
    },
    {
        "recordId":  "recvni9FGql0et",
        "companyName":  "Electro Tharwat",
        "country":  "埃及",
        "website":  "https://electro-tharwat.com",
        "existingEmail":  "",
        "contactsCard":  "Hossam Helmy | Vice Chairman \u0026 Managing Director | - | -\nFathy Selim | Overseas Operations Director | - | -\nMostafa Helmy | Vice Chairman | - | -"
    },
    {
        "recordId":  "recvnigYEz0nMq",
        "companyName":  "BCC Group",
        "country":  "阿塞拜疆",
        "website":  "https://www.bcc-grp.com/eng/",
        "existingEmail":  "office@bcc-grp.com",
        "contactsCard":  "Leyla Babayeva | Procurement Manager \u0026 QA/QC | - | -\nLeyla Rzayeva | Supply Chain Coordinator | - | -\n通用 | - | office@bcc-grp.com | -\n通用 | - | info@bcc-grp.com | -"
    },
    {
        "recordId":  "recvnig2wHrMRC",
        "companyName":  "Transformadores TUSAN S.A.",
        "country":  "智利",
        "website":  "https://tusan.cl",
        "existingEmail":  "ventas@tusan.cl",
        "contactsCard":  "Leonardo Lorca Muñoz | Gerente General | - | -\nJavier Fernández Mizgier | Gerente de Operaciones | - | -\nLuis Pulgar | Key Account Manager | - | -\nMarcelo Fleming | Encargado Regional Norte | - | -\n通用 | - | ventas@tusan.cl | -"
    },
    {
        "recordId":  "recvnigYEzwsbP",
        "companyName":  "Step Energy",
        "country":  "格鲁吉亚",
        "website":  "https://stepenergy.ge/en/",
        "existingEmail":  "info@stepenergy.ge",
        "contactsCard":  "Mark Sandler | CEO | - | -\n通用 | - | info@stepenergy.ge | -"
    },
    {
        "recordId":  "recvni8IRJp3cF",
        "companyName":  "PT Elsewedy Electric Indonesia",
        "country":  "印度尼西亚",
        "website":  "https://elsewedyelectric.com/country?id=17",
        "existingEmail":  "info.id@elsewedy.com",
        "contactsCard":  "通用 | - | info.id@elsewedy.com | -"
    },
    {
        "recordId":  "recvni8IRJJf2g",
        "companyName":  "ACME Insulation Co., Ltd.",
        "country":  "泰国",
        "website":  "https://acme.in.th/",
        "existingEmail":  "acmeinsulation@hotmail.com",
        "contactsCard":  "通用 | - | acmeinsulation@hotmail.com | -\nDinesh Agarwal | Founder \u0026 Managing Director | - | -\nRangsit Nouvakool | HR Manager | - | -"
    },
    {
        "recordId":  "recvnilDYudx2o",
        "companyName":  "Signal Power \u0026 Energy (T) Ltd",
        "country":  "坦桑尼亚",
        "website":  "http://www.signalelectricals.com",
        "existingEmail":  "tanzania@signalelectricals.com",
        "contactsCard":  "通用 | - | tanzania@signalelectricals.com | +255 222 862 018"
    },
    {
        "recordId":  "recvnicuhLRsr9",
        "companyName":  "T \u0026 R Power Engineering Pvt Ltd",
        "country":  "斯里兰卡",
        "website":  "https://trpowereng.com",
        "existingEmail":  "info@trpowereng.com",
        "contactsCard":  "Terrance Gunawardana | Managing Director | - | -\nRatnam Vigneswaran | Director | - | -\n通用 | - | info@trpowereng.com | -\n通用 | - | engineering@trpowereng.com | -"
    },
    {
        "recordId":  "recvnilDYugNem",
        "companyName":  "Global Engineering Systems (GES)",
        "country":  "喀麦隆",
        "website":  "https://gloensys.com",
        "existingEmail":  "info@gloensys.com",
        "contactsCard":  "Leonard KAMDEM | Directeur Général | - | -\n通用 | - | info@gloensys.com | -"
    },
    {
        "recordId":  "recvnig2wHDtAS",
        "companyName":  "J.E. Jaimes Ingenieros S.A.S.",
        "country":  "哥伦比亚",
        "website":  "https://jejaimes.com.co",
        "existingEmail":  "contacto@jejaimes.com.co",
        "contactsCard":  "通用 | - | contacto@jejaimes.com.co | -\nEnrique Jaimes | CEO/创始人 | - | -"
    },
    {
        "recordId":  "recvnigYEzLrqv",
        "companyName":  "Electrum Holding Sp. z o.o.",
        "country":  "波兰",
        "website":  "https://electrum.pl/en/",
        "existingEmail":  "epc@electrum.pl",
        "contactsCard":  "通用 | - | electrum@electrum.pl | -\n通用(EPC) | - | epc@electrum.pl | -\n通用(O\u0026M) | - | om@electrum.pl | -"
    },
    {
        "recordId":  "recvnicJcOqmgT",
        "companyName":  "Karam Group Inc.",
        "country":  "伊拉克",
        "website":  "http://www.karamgroup.bloombiz.com",
        "existingEmail":  "",
        "contactsCard":  "Muhammed AlJiboo | Managing Director | - | -"
    },
    {
        "recordId":  "recvnicJcOuzUI",
        "companyName":  "Al Hassan Electricals Company LLC (Al Hassan LLC)",
        "country":  "阿曼",
        "website":  "https://alhassanllc.com",
        "existingEmail":  "customercare.ahe@alhassanllc.com",
        "contactsCard":  "Mr. Maqbool Ali Salman | CEO | - | -\nMr. Haider | 联系人 | - | -\n通用 | - | customercare.ahe@alhassanllc.com | -\n通用(Al Ghubra门店) | - | ghoubra.sr@alhassanllc.com | -\n通用(Honda Road门店) | - | honda.sr@alhassanllc.com | -\n通用(Al Mabella门店) | - | mobella.sr@alhassanllc.com | -"
    },
    {
        "recordId":  "recvnirsSUTyqW",
        "companyName":  "Al-Rashed Holdings – Power Services Division",
        "country":  "科威特",
        "website":  "https://www.al-rashedholdings.com",
        "existingEmail":  "psd@al-rashed.com",
        "contactsCard":  "Cherian George | Manager - Purchase \u0026 Logistics | - | -\nMohamed Kamal | Sales Manager | - | -\nBassim Al Rashed | CEO | - | -\n通用 | - | psd@al-rashed.com | -\n通用 | - | info@al-rashed.com | -"
    },
    {
        "recordId":  "recvnirsSUQYWj",
        "companyName":  "شركة البراق الأول (Al Buraq Al Awal)",
        "country":  "利比亚",
        "website":  "https://www.alburaqalawal.ly",
        "existingEmail":  "procurement@alburaqalawal.ly",
        "contactsCard":  "通用 | - | procurement@alburaqalawal.ly | -\n通用 | - | Executive_director@alburaqalawal.ly | -\n通用 | - | technical_support@alburaqalawal.ly | -\n通用 | - | financial@alburaqalawal.ly | -"
    },
    {
        "recordId":  "recvninCcw0Npm",
        "companyName":  "Compañía Anónima Moretran",
        "country":  "厄瓜多尔",
        "website":  "https://www.moretran.ec",
        "existingEmail":  "servicioalcliente@inproel.com",
        "contactsCard":  "通用 | - | servicioalcliente@inproel.com | +593 96 995 5897"
    },
    {
        "recordId":  "recvni8IRJjuFU",
        "companyName":  "Thai Patanakit Transformer Co., Ltd.",
        "country":  "泰国",
        "website":  "https://www.thaipatanakit.co.th",
        "existingEmail":  "info@thaipatanakit.co.th",
        "contactsCard":  "通用 | - | info@thaipatanakit.co.th | -"
    },
    {
        "recordId":  "recvnig2wH1qBA",
        "companyName":  "Engetecnica Engenharia e Construção",
        "country":  "巴西",
        "website":  "https://www.engetecnica.com.br",
        "existingEmail":  "contato@engetecnica.com.br",
        "contactsCard":  "Lucas Rausis | Gerente Operacional | - | -\nGuilherme Anzanello | Gerente de Propostas | - | -\n通用 | - | contato@engetecnica.com.br | -"
    },
    {
        "recordId":  "recvninCcwYb2X",
        "companyName":  "Transformatec (Transformadores Santa Cruz)",
        "country":  "玻利维亚",
        "website":  "https://transformatec.com.bo/",
        "existingEmail":  "transformatec@hotmail.com",
        "contactsCard":  "通用 | - | transformatec@hotmail.com | +591 766 077 06"
    },
    {
        "recordId":  "recvni9FGqw1js",
        "companyName":  "EQUIPAFRO ANGOLA - Representações Comerciais, Comércio Geral, Importação e Exportação, Lda.",
        "country":  "安哥拉",
        "website":  "https://equipafro.com",
        "existingEmail":  "angola@equipafro.com",
        "contactsCard":  "通用 | - | angola@equipafro.com | +244 926 442 354\n通用(葡萄牙总部) | - | intertrade@equipafro.pt | +351 937 818 938"
    },
    {
        "recordId":  "recvnirsSU31jk",
        "companyName":  "Popular Electricals \u0026 Trading Company W.L.L",
        "country":  "卡塔尔",
        "website":  "https://www.popularqatar.com/",
        "existingEmail":  "info@popularqatar.com",
        "contactsCard":  "通用 | - | info@popularqatar.com | -\n通用(Najma分部) | - | najma@popularqatar.com | -\n通用(Barwa分部) | - | barwa@popularqatar.com | -\n通用(仓库) | - | warehouse@popularqatar.com | -\n总部热线 | - | - | +974 33091741"
    },
    {
        "recordId":  "recvni9FGqzD8k",
        "companyName":  "Polyphase Systems Ltd",
        "country":  "肯尼亚",
        "website":  "https://www.polyphase.co.ke",
        "existingEmail":  "enquiries@polyphase.co.ke",
        "contactsCard":  "通用 | - | enquiries@polyphase.co.ke | -\n通用 | - | info@polyphase.co.ke | -"
    },
    {
        "recordId":  "recvnik6Ix1FN6",
        "companyName":  "ОАО «Завод Айнур» (AINUR)",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://ainur.ru",
        "existingEmail":  "office@ainur.ru",
        "contactsCard":  "Мащенко А.В. | 总经理 | - | -\n通用(办公室) | - | office@ainur.ru | -\n通用(销售部) | - | market@ainur.ru | -\n通用(备用) | - | zavodainur@mail.ru | -"
    },
    {
        "recordId":  "recvni9FGq0oOr",
        "companyName":  "Demdok Ghana Limited",
        "country":  "加纳",
        "website":  "https://www.demdokghltd.com",
        "existingEmail":  "support@demdokghltd.com",
        "contactsCard":  "Francis Selorm D. Adarko | Managing Director | - | -\nWisdom Edem Amedorme | Co-Director | - | -\n通用 | - | support@demdokghltd.com | -"
    },
    {
        "recordId":  "recvninCcwAES5",
        "companyName":  "Panalift S.A.",
        "country":  "巴拿马",
        "website":  "https://www.panaliftsa.com",
        "existingEmail":  "proyectos@panaliftsa.com",
        "contactsCard":  "通用 | - | proyectos@panaliftsa.com | -"
    },
    {
        "recordId":  "recvnirsSUwX2T",
        "companyName":  "Electro-Mechanical Co. W.L.L. Qatar (QEMC)",
        "country":  "卡塔尔",
        "website":  "https://emc.com.qa",
        "existingEmail":  "qemc@emc.com.qa",
        "contactsCard":  "通用 | - | qemc@emc.com.qa | -\n通用 | - | info@emc.com.qa | -"
    },
    {
        "recordId":  "recvni8IRJkNq3",
        "companyName":  "Vietnam Electrical Equipment Corporation (GELEX)",
        "country":  "越南",
        "website":  "https://gelex-electric.com/en",
        "existingEmail":  "info@gelex-electric.com",
        "contactsCard":  "通用 | - | info@gelex-electric.com | -"
    },
    {
        "recordId":  "recvni8IRJT8wd",
        "companyName":  "PT Riasarana Electrindo",
        "country":  "印度尼西亚",
        "website":  "https://www.risacorps.com",
        "existingEmail":  "info@risacorps.com",
        "contactsCard":  "Irene Djuwidja | Director | - | -\n通用 | - | info@risacorps.com | +62 811-1091-899"
    },
    {
        "recordId":  "recvnig2wH29Cj",
        "companyName":  "VGS Energia (VGS Comércio de Materiais Elétricos Ltda)",
        "country":  "巴西",
        "website":  "https://www.vgsenergia.com.br",
        "existingEmail":  "maanain@onda.com.br",
        "contactsCard":  "Viviane Goncalves dos Santos | Sócio-administrador | - | (19) 99185-8264\n通用 | - | maanain@onda.com.br | -"
    },
    {
        "recordId":  "recvnicJcON98u",
        "companyName":  "Jordan Bautak Company (JBC)",
        "country":  "约旦",
        "website":  "https://www.jordanbautak.com",
        "existingEmail":  "info@jordanbautak.com",
        "contactsCard":  "通用 | - | info@jordanbautak.com | -\nMajd Masri | VP/Managing Director | - | -\nAmr Nimer | Sales Director | - | -"
    },
    {
        "recordId":  "recvnicuhLmXlz",
        "companyName":  "Hashem Electric Co. Ltd. (HEC)",
        "country":  "孟加拉国",
        "website":  "https://www.hecbd.com",
        "existingEmail":  "hec@hecbd.com",
        "contactsCard":  "通用 | - | hec@hecbd.com | -\nMrs Jahanara Jedida Khanam | Chairman | - | -\nMr. Mohammad Julhas | Managing Director | - | -\nMr. Azmal Hossain | Director | - | -\nMr. Mehedi Hasan | Director | - | -\nMr. Abul Ehsan | Director | - | -\nMr. Abu Bakar Siddique | Director | - | -"
    },
    {
        "recordId":  "recvnirsSUPfAU",
        "companyName":  "Kuwait Technology Co. General Trading \u0026 Contracting",
        "country":  "科威特",
        "website":  "https://www.ktckuwait.com",
        "existingEmail":  "info@ktckuwait.com",
        "contactsCard":  "Faisal Yassin | General Manager | - | -\nHamdi Ahmed | Manager of Projects | - | -\n通用 | - | info@ktckuwait.com | -"
    },
    {
        "recordId":  "recvni9FGqHHiB",
        "companyName":  "IR3T (Ivoirienne de Régulation de Tension et Travaux Transformateurs)",
        "country":  "科特迪瓦",
        "website":  "https://www.ir3t.com",
        "existingEmail":  "info_ir3t@yahoo.com",
        "contactsCard":  "René Konan KOUADIO | 总经理/Director | - | -\n通用 | - | info_ir3t@yahoo.com | -"
    },
    {
        "recordId":  "recvnig2wHC28h",
        "companyName":  "Transformadores CH S.A. (Transformadores 2015)",
        "country":  "智利",
        "website":  "https://www.transformadores.cl",
        "existingEmail":  "ch@transformadores.cl",
        "contactsCard":  "Camilo Herrera González | Gerente General | - | -\nMarcelo Herrera Krause | Gerente | - | -\nPeter Herrera Krause | Jefe De Área | - | -\n通用 | - | ch@transformadores.cl | -\n通用 | - | ventas@transformadores.cl | -\n通用(北部) | - | zonanorte@transformadores.cl | -"
    },
    {
        "recordId":  "recvni9FGqkDB2",
        "companyName":  "Sienna Services",
        "country":  "加纳",
        "website":  "https://siennagh.com",
        "existingEmail":  "info@siennagh.com",
        "contactsCard":  "通用 | - | info@siennagh.com | -\nBen Yehieli | Director of Business Development | - | -\nAugustine Ofori | Procurement Manager | - | -\nRuth Mensah | Procurement Officer | - | -\nStefan Benchimol Dahan | Head of Projects | - | -"
    },
    {
        "recordId":  "recvnirsSU7F8f",
        "companyName":  "AL ELEC SPA (Entreprise d\u0027Électrification d\u0027Algérie)",
        "country":  "阿尔及利亚",
        "website":  "https://alelec.dz",
        "existingEmail":  "secretariatpdg@alelec.dz",
        "contactsCard":  "通用 | 秘书处/PDG办公室 | secretariatpdg@alelec.dz | -\n通用 | Direction Réalisation（项目实施部） | dr@alelec.dz | -\n通用 | Direction Logistique（物流部） | dl@alelec.dz | -\n通用 | Direction Commerciale et Engineering（商务与工程部） | dce@alelec.dz | -\n通用 | - | info@alelec.com | -"
    },
    {
        "recordId":  "recvnigYEz4bo2",
        "companyName":  "EA Georgia LLC",
        "country":  "格鲁吉亚",
        "website":  "https://eageorgia.ge",
        "existingEmail":  "info@eageorgia.ge",
        "contactsCard":  "Gegi Gvazava | - | - | -\n通用 | - | info@eageorgia.ge | -"
    },
    {
        "recordId":  "recvninCcwSlqY",
        "companyName":  "Tritec S.R.L.",
        "country":  "玻利维亚",
        "website":  "https://tritecbolivia.com/",
        "existingEmail":  "ventas@tritecbolivia.com",
        "contactsCard":  "通用 | - | ventas@tritecbolivia.com | -\n通用(Cochabamba) | - | cochabamba@tritecbolivia.com | -\n通用(Santa Cruz) | - | santacruz@tritecbolivia.com | -\n通用(La Paz) | - | lapaz@tritecbolivia.com | -\nRoy Rico | Gerente General | - | -"
    },
    {
        "recordId":  "recvni8IRJJvxU",
        "companyName":  "PWH (Thailand) Co., Ltd.",
        "country":  "泰国",
        "website":  "https://pwhthailand.com",
        "existingEmail":  "praphano@pwhthailand.com",
        "contactsCard":  "通用 | - | praphano@pwhthailand.com | -\n通用 | - | katechai@ssggrating.com | -"
    },
    {
        "recordId":  "recvnhHDSQYvM7",
        "companyName":  "ООО \"Elite Power System\"",
        "country":  "乌兹别克斯坦",
        "website":  "https://elitepowersystem.gl.uz/",
        "existingEmail":  "elitepowersystem@mail.ru",
        "contactsCard":  "Султанов Исламбек | Директор | - | -\n通用 | - | elitepowersystem@mail.ru | -"
    },
    {
        "recordId":  "recvnigYEz4Pkh",
        "companyName":  "AMPLI S.A.",
        "country":  "波兰",
        "website":  "http://ampli.com.pl",
        "existingEmail":  "biuro@ampli.com.pl",
        "contactsCard":  "Waldemar Madura | Prezes Zarządu (President) | - | -\nArtur Kostyrzewski | Wiceprezes Zarządu (Vice President) | - | -\n通用 | - | biuro@ampli.com.pl | -"
    },
    {
        "recordId":  "recvninCcwuFrE",
        "companyName":  "Transformer Industries, Inc.",
        "country":  "巴拿马",
        "website":  "https://www.tii.com.pa/",
        "existingEmail":  "",
        "contactsCard":  ""
    },
    {
        "recordId":  "recvnilDYuyaeR",
        "companyName":  "3MD Energy SA",
        "country":  "塞内加尔",
        "website":  "https://www.3mdenergy.com",
        "existingEmail":  "info@3mdenergy.com",
        "contactsCard":  "通用 | - | info@3mdenergy.com | -\nMomar Diouf | Founder \u0026 Directeur Général | - | -\nBabacar Diouf | Directeur Commercial \u0026 Marketing | - | -"
    },
    {
        "recordId":  "recvni9FGqRYLp",
        "companyName":  "ProRedes Utilities SA",
        "country":  "安哥拉",
        "website":  "https://proredesutilities.com",
        "existingEmail":  "info@proredesgroup.com",
        "contactsCard":  "通用 | - | info@proredesgroup.com | -"
    },
    {
        "recordId":  "recvnirsSUYSBS",
        "companyName":  "Interstar Electricals \u0026 Equipments WLL",
        "country":  "巴林",
        "website":  "https://interstarelectrical.com",
        "existingEmail":  "isee@batelco.com.bh",
        "contactsCard":  "通用 | - | isee@batelco.com.bh | -"
    },
    {
        "recordId":  "recvnigYEzJWy5",
        "companyName":  "AZFEN MMC",
        "country":  "阿塞拜疆",
        "website":  "https://www.azfen.com",
        "existingEmail":  "info@azfen.com",
        "contactsCard":  "通用 | - | info@azfen.com | -"
    },
    {
        "recordId":  "recvnicJcOBWSa",
        "companyName":  "Trans Jordan for Electromechanical Supplies Co.",
        "country":  "约旦",
        "website":  "https://www.transjordan.net",
        "existingEmail":  "gm@transjordan.net",
        "contactsCard":  "通用 | - | gm@transjordan.net | -\nKhaled Lattouf | CEO | - | -\nAhmad Dalleh | Chief Accountant | - | -\nMuath Ghanem | Maintenance Engineer | - | -"
    },
    {
        "recordId":  "recvninCcwgHIo",
        "companyName":  "Techint Ingeniería y Construcción (Techint E\u0026C)",
        "country":  "阿根廷",
        "website":  "https://www.techint.com",
        "existingEmail":  "info@techint.com",
        "contactsCard":  "通用 | - | info@techint.com | -"
    },
    {
        "recordId":  "recvnicuhLq75m",
        "companyName":  "MISAAF Energy (Pvt.) Ltd.",
        "country":  "巴基斯坦",
        "website":  "https://misaafenergypvtltd.com",
        "existingEmail":  "info@misaafenergypvtltd.com",
        "contactsCard":  "Faizan Silat | CEO | - | -\n通用 | - | info@misaafenergypvtltd.com | -"
    },
    {
        "recordId":  "recvnilDYutDV0",
        "companyName":  "Acon Electricals Limited",
        "country":  "坦桑尼亚",
        "website":  "https://acon.co.tz",
        "existingEmail":  "info@acon.co.tz",
        "contactsCard":  "通用 | - | info@acon.co.tz | -"
    },
    {
        "recordId":  "recvnigYEzeDhp",
        "companyName":  "Energy Group (LLC)",
        "country":  "乌克兰",
        "website":  "https://eg-ltd.com.ua/en/",
        "existingEmail":  "info@eg-ltd.com.ua",
        "contactsCard":  "通用 | - | info@eg-ltd.com.ua | -"
    },
    {
        "recordId":  "recvnirsSUt2Sw",
        "companyName":  "UNEECO (Universal Electro-Engineering Co.)",
        "country":  "巴林",
        "website":  "https://www.uneeco.com",
        "existingEmail":  "uneeco@uneeco.com",
        "contactsCard":  "Abdulrahman Juma | Chairman \u0026 Managing Director | - | -\nJayashankar Viswanathan | Chief Operating Officer | - | -\nAbdulla Juma | Director | - | -\nG. Shanthakumar | Manager, MV Support | - | -\n通用 | - | uneeco@uneeco.com | -"
    },
    {
        "recordId":  "recvnicJcOclBB",
        "companyName":  "UniTech EPC Solutions",
        "country":  "伊拉克",
        "website":  "https://unitech-epc.com",
        "existingEmail":  "info@unitech-epc.com",
        "contactsCard":  "Mustafa Ibrahim | Founder \u0026 CEO | - | -\nSabti Mohammed | Projects Manager | - | -\n通用 | - | info@unitech-epc.com | -"
    },
    {
        "recordId":  "recvni9FGq2qbK",
        "companyName":  "Wilkins Engineering Limited",
        "country":  "加纳",
        "website":  "https://wilkinsengineering.com",
        "existingEmail":  "info@wilkinsengineering.com",
        "contactsCard":  "Kofi Omane Frimpong | CEO | - | -\nPortia Osei Dosu | Procurement \u0026 Logistics Manager | - | -\nAlbert Owusu Antwi | Marketing \u0026 Sales Manager | - | -\n通用 | - | info@wilkinsengineering.com | -"
    },
    {
        "recordId":  "recvni9FGqeazr",
        "companyName":  "Le Grand Bâtiment",
        "country":  "科特迪瓦",
        "website":  "https://www.legrandbatiment.ci/",
        "existingEmail":  "contact@legrandbatiment.ci",
        "contactsCard":  "通用 | - | contact@legrandbatiment.ci | +225 0564240505"
    },
    {
        "recordId":  "recvnilDYunJPv",
        "companyName":  "JS ElectroMec Ltd",
        "country":  "坦桑尼亚",
        "website":  "https://www.jselectromec.co.tz/",
        "existingEmail":  "info@jselectromec.co.tz",
        "contactsCard":  "John Ngandaku | Owner/CEO | - | -\nAthanas Ngandaku | Director, Operations | - | -\nArtur Faustine | Business Development Officer | - | -\n通用 | - | info@jselectromec.co.tz | -\n通用 | - | sales@jselectromec.co.tz | -"
    },
    {
        "recordId":  "recvninCcw9i13",
        "companyName":  "Amper S.R.L. (AmperXGroup)",
        "country":  "玻利维亚",
        "website":  "https://amperxgroup.com",
        "existingEmail":  "ventas@amperonline.com",
        "contactsCard":  "通用 | - | ventas@amperonline.com | +591 70520769\n通用(Santa Cruz) | - | ventasscz@amperonline.com | -\n通用 | - | amper@amperonline.com | -"
    },
    {
        "recordId":  "recvninCcwBMXr",
        "companyName":  "INDEMEC SRL",
        "country":  "玻利维亚",
        "website":  "https://www.indemecbolivia.com",
        "existingEmail":  "indemec_cbba@hotmail.com",
        "contactsCard":  "通用 | - | indemec_cbba@hotmail.com | +591 70347001"
    },
    {
        "recordId":  "recvnhHDSQhxjE",
        "companyName":  "ROOQ Electric Group Co., Ltd",
        "country":  "哈萨克斯坦",
        "website":  "https://rooq.kz",
        "existingEmail":  "rooqegroup@gmail.com",
        "contactsCard":  "Marlan | 销售经理 | - | +7 771 265-16-67\nAyaulym | 销售经理 | - | +7 705 175-16-67\nAli | 销售经理 | - | +7 771 265-16-68\n通用 | - | rooqegroup@gmail.com | -\n通用 | - | rooqelectric.groupkz@mail.ru | -"
    },
    {
        "recordId":  "recvnhxt0zvlkK",
        "companyName":  "Elektrint (Nigeria) Limited",
        "country":  "尼日利亚",
        "website":  "https://www.elektrint.com",
        "existingEmail":  "elektrintlagos@elektrint.com",
        "contactsCard":  "Aletor Adoghe | Managing Director | - | -\nLoveth Bayo-Adenuga | Head of Procurement | - | -\nAlex Olalekan Onipede | Commercial and Business Development Manager | - | -\n通用 | - | elektrintlagos@elektrint.com | -"
    },
    {
        "recordId":  "recvnig2wH7bbC",
        "companyName":  "CDA Ingenieros Perú",
        "country":  "秘鲁",
        "website":  "https://cda-ingenieros.com",
        "existingEmail":  "ventas@cda-ingenieros.com",
        "contactsCard":  "通用 | - | ventas@cda-ingenieros.com | +51 951 411 957"
    },
    {
        "recordId":  "recvnirsSUIdRa",
        "companyName":  "Larsen \u0026 Toubro Qatar L.L.C.",
        "country":  "卡塔尔",
        "website":  "https://www.larsentoubro.com",
        "existingEmail":  "ltqatar@lntecc.com",
        "contactsCard":  "通用 | - | ltqatar@lntecc.com | -\nGanesh Rajagopal | Head \u0026 CEO | - | -\nSenthil Kumar | Head of Supply Chain Management | - | -"
    },
    {
        "recordId":  "recvninCcwrTpj",
        "companyName":  "Tecnología Total Tectotal Cía. Ltda.",
        "country":  "厄瓜多尔",
        "website":  "https://tectotal.com.ec",
        "existingEmail":  "contacto@tectotal.com.ec",
        "contactsCard":  "通用 | - | contacto@tectotal.com.ec | -\nMario Andres Mantilla Zumbana | Asistente de Compras y Logística | - | -"
    },
    {
        "recordId":  "recvnirsSUjLv8",
        "companyName":  "أكاكوس ليبيا للخدمات الكهروميكانيكية (Akacus Libya for Electromechanical Services – ALESCO)",
        "country":  "利比亚",
        "website":  "http://www.alesco.com.ly",
        "existingEmail":  "g.manager@alesco.ly",
        "contactsCard":  "通用 | - | info@alesco.ly | -\n通用(总经理信箱) | General Manager | g.manager@alesco.ly | -"
    },
    {
        "recordId":  "recvni9FGqBwuZ",
        "companyName":  "Thames Electricals Ltd",
        "country":  "肯尼亚",
        "website":  "https://www.thameselectricals.com",
        "existingEmail":  "enquiry@tlac.co.ke",
        "contactsCard":  "Nimish Desai | General Manager | - | -\nJignesh Suchak | Sales Manager | - | -\n通用 | - | enquiry@tlac.co.ke | -"
    },
    {
        "recordId":  "recvnirsSUZ0Oh",
        "companyName":  "Al Kulaib International Trading \u0026 Contracting Co. W.L.L.",
        "country":  "科威特",
        "website":  "https://kulaib-int.com",
        "existingEmail":  "al@kulaib-int.com",
        "contactsCard":  "通用 | - | al@kulaib-int.com | -\n通用 | - | sales@kulaib-int.com | -"
    },
    {
        "recordId":  "recvni8IRJwu3p",
        "companyName":  "Fujian Electric Power Engineering Company (Philippines) Inc. (FEPEC / PowerChina Fujian)",
        "country":  "菲律宾",
        "website":  "https://fepec.ph/",
        "existingEmail":  "fepec.ph@gmail.com",
        "contactsCard":  "通用 | - | fepec.ph@gmail.com | -"
    },
    {
        "recordId":  "recvnig2wHzjMX",
        "companyName":  "Gtel Grupo Tecnico De Eletromecânica S.A",
        "country":  "巴西",
        "website":  "https://www.gtelsa.com.br",
        "existingEmail":  "gtel@gtel-sp.com.br",
        "contactsCard":  "通用 | - | gtel@gtel-sp.com.br | +55 11 94121-5771\nSaulo Toshiaki Honma | 总裁 (Presidente) | - | -\nAntonio Celso Padovani | 董事 (Diretor) | - | -\nHeber Edilberto Lopes Neves Vidal | 董事 (Diretor) | - | -\nRafael Felice Perrella | 董事 (Diretor) | - | -"
    },
    {
        "recordId":  "recvnigYEzly6O",
        "companyName":  "Polimex Energetyka Sp. z o.o.",
        "country":  "波兰",
        "website":  "https://www.polimex-mostostal.pl/en/grupa-kapitalowa/polimex-energetyka",
        "existingEmail":  "kontakt@polimex-energetyka.pl",
        "contactsCard":  "通用 | - | kontakt@polimex-energetyka.pl | -\nGrzegorz Bednarski | Prezes Zarządu (CEO) | - | -\nRafał Rudko | Vice President of the Management Board | - | -"
    },
    {
        "recordId":  "recvnigYEzI4mP",
        "companyName":  "VOLTAGE Group",
        "country":  "乌克兰",
        "website":  "https://voltageg.com",
        "existingEmail":  "europe@voltageg.com",
        "contactsCard":  "Vitalii Nykolaienko | CEO | - | -\nDmytro Furdyha | Executive Director | - | -\nViktor Bilan | Commercial Director | - | -\n通用(客户关系) | - | europe@voltageg.com | -\n通用(采购部) | - | procurement@voltageg.com | -"
    },
    {
        "recordId":  "recvnilDYu3Wt9",
        "companyName":  "CMI CAMEROUN SARL",
        "country":  "喀麦隆",
        "website":  "https://cmi-cameroun.com",
        "existingEmail":  "direction@cmi-cameroun.com",
        "contactsCard":  "通用 | - | direction@cmi-cameroun.com | -\n通用 | - | e-commerce@cmi-cameroun.com | -\n通用 | - | yaounde@cmi-cameroun.com | -\n通用 | - | bonamoussadi@cmi-cameroun.com | -\n通用 | - | kribi@cmi-cameroun.com | -"
    },
    {
        "recordId":  "recvnhHDSQh7mh",
        "companyName":  "JSC Chirchik Transformer Plant",
        "country":  "乌兹别克斯坦",
        "website":  "https://chtz.uz",
        "existingEmail":  "info@chtz.uz",
        "contactsCard":  "Kayumov Jamshid Ganievich | CEO | - | -\n通用 | - | info@chtz.uz | -"
    },
    {
        "recordId":  "recvnilDYujFnq",
        "companyName":  "Abay Transformers PLC",
        "country":  "埃塞俄比亚",
        "website":  "https://abaytransformers.com/en/",
        "existingEmail":  "abaytransformer@gmail.com",
        "contactsCard":  "通用 | - | abaytransformer@gmail.com | -"
    },
    {
        "recordId":  "recvnig2wHTWMG",
        "companyName":  "A.Cabine Materiais Elétricos LTDA.",
        "country":  "巴西",
        "website":  "https://www.acabine.com.br",
        "existingEmail":  "vendas@acabine.com.br",
        "contactsCard":  "通用 | - | vendas@acabine.com.br | +55 11 2842-5286"
    },
    {
        "recordId":  "recvnik6IxXMBv",
        "companyName":  "Магазин 220Volt.kg",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://220volt.kg",
        "existingEmail":  "220v.kg@mail.ru",
        "contactsCard":  "通用 | - | 220v.kg@mail.ru | -"
    },
    {
        "recordId":  "recvnik6Ix9Lxd",
        "companyName":  "Строительная компания «ПРОМА Строй»",
        "country":  "吉尔吉斯斯坦",
        "website":  "https://www.proma.kg/",
        "existingEmail":  "info@proma.kg",
        "contactsCard":  "通用 | - | info@proma.kg | -"
    },
    {
        "recordId":  "recvni8IRJkzPp",
        "companyName":  "McGraw Engineering",
        "country":  "菲律宾",
        "website":  "https://mcgrawengineering.com",
        "existingEmail":  "sales@mcgrawengineering.com",
        "contactsCard":  "Cheryll Davantes | General/Sales Manager | - | -\n通用 | - | sales@mcgrawengineering.com | -\n通用 | - | purchasing@mcgrawengineering.com | -"
    },
    {
        "recordId":  "recvnig2wH2xio",
        "companyName":  "Tovar Electroequipos S.A. de C.V.",
        "country":  "墨西哥",
        "website":  "https://tovar.com.mx",
        "existingEmail":  "contacto@tesagrupo.com",
        "contactsCard":  "通用 | - | contacto@tesagrupo.com | -\n通用 | - | marketing@tesagrupo.com | -\nJavier Gamero | Gerente General | - | -\nCrescencio Tovar | Director de Ventas | - | -\nDonaldo Meneses | Comprador | - | -"
    },
    {
        "recordId":  "recvni8IRJKBOP",
        "companyName":  "Equator Engineering Sdn. Bhd.",
        "country":  "马来西亚",
        "website":  "https://equatorengineering.com",
        "existingEmail":  "sales@equatorengineering.com",
        "contactsCard":  "通用 | - | sales@equatorengineering.com | -\nNgooi Swee Woon | Managing Director | - | -"
    },
    {
        "recordId":  "recvnigYEzaQ6K",
        "companyName":  "Tamira LLC",
        "country":  "格鲁吉亚",
        "website":  "https://www.tamira.com.ge",
        "existingEmail":  "info@tamira.com.ge",
        "contactsCard":  "通用 | - | info@tamira.com.ge | -\nAleksandre Kanashvili | Sales Manager | - | -"
    },
    {
        "recordId":  "recvninCcw9YiX",
        "companyName":  "i2E Ingenieros Eléctricos Electrónicos",
        "country":  "厄瓜多尔",
        "website":  "https://www.i2e.com.ec",
        "existingEmail":  "gerencia@i2e.com.ec",
        "contactsCard":  "Wilfrido Obando Sevilla | Propietario / Owner | - | -\n通用 | - | gerencia@i2e.com.ec | -\n通用 | - | i2e1@i2e.com.ec | -"
    },
    {
        "recordId":  "recvnig2wHut8P",
        "companyName":  "Vialed Import de Colombia SAS",
        "country":  "哥伦比亚",
        "website":  "https://www.vialedimport.com",
        "existingEmail":  "vialedimport@hotmail.com",
        "contactsCard":  "通用 | - | vialedimport@hotmail.com | +57 312 344 6002"
    },
    {
        "recordId":  "recvnig2wHTBtR",
        "companyName":  "EPC Ingeniería S.A.S.",
        "country":  "哥伦比亚",
        "website":  "https://www.epcingenieria.com.co/",
        "existingEmail":  "gerencia@epcingenieria.com.co",
        "contactsCard":  "通用 | - | gerencia@epcingenieria.com.co | -\nErnesto Pinzon Cabrera | Director de proyectos | - | -\nStephanie Pinzon | Lider de adquisiciones estratégicas | - | -"
    },
    {
        "recordId":  "recvnig2wHBCSY",
        "companyName":  "JD Eléctricos",
        "country":  "哥伦比亚",
        "website":  "https://www.jdelectricos.com.co/",
        "existingEmail":  "ventas@jdelectricos.com.co",
        "contactsCard":  "通用 | - | ventas@jdelectricos.com.co | -\nCarolina Cerquera | 销售 | - | +57 320 339 25 65\nDianie Novoa | 销售 | - | +57 320 270 57 34\nEsteban Ramirez | 销售 | - | +57 310 492 84 93\nJuan David Moreno | 销售 | - | +57 323 225 74 26\nMauricio Peña | 销售 | - | +57 313 406 42 11\nNicolas Bernal | 销售 | - | +57 323 573 01 00\nVladimir Molina | 销售 | - | +57 311 203 11 38"
    },
    {
        "recordId":  "recvnicuhL3F6n",
        "companyName":  "Voltamp Electricals Pvt. Ltd.",
        "country":  "印度",
        "website":  "https://www.voltamp.in/",
        "existingEmail":  "voltampkol@gmail.com",
        "contactsCard":  "Jubin Shah | 董事/总经理 | - | -\nAshish Manubhai Shah | 董事 | - | -\n通用 | - | voltampkol@gmail.com | -"
    },
    {
        "recordId":  "recvnilDYuiZdG",
        "companyName":  "Shyama Power India Limited",
        "country":  "坦桑尼亚",
        "website":  "https://www.shyamapower.com",
        "existingEmail":  "info@shyamapower.com",
        "contactsCard":  "通用 | - | info@shyamapower.com | -"
    },
    {
        "recordId":  "recvninCcw7yNX",
        "companyName":  "Importadora OTECE",
        "country":  "厄瓜多尔",
        "website":  "https://www.otece.com.ec",
        "existingEmail":  "ventas@otece.com.ec",
        "contactsCard":  "通用 | - | info@otece.com.ec | -\n通用(销售) | - | ventas@otece.com.ec | +593 998258004 / +593 984938272 / +593 998832562\n通用(Tumbaco) | - | ventastumbaco@otece.com.ec | +593 998258636\n通用(财务) | - | contabilidad@otece.com.ec | -"
    },
    {
        "recordId":  "recvninCcwon4o",
        "companyName":  "ESEMEC S.A.",
        "country":  "厄瓜多尔",
        "website":  "https://esemec.com",
        "existingEmail":  "ventas@esemec.com",
        "contactsCard":  "通用 | - | ventas@esemec.com | +593 9 9605 1222\n通用(销售) | - | ventas@esemec.com | +593 9 8559 1699\n通用(销售) | - | ventas@esemec.com | +593 9 9944 6799\n通用 | - | sgerencia@esemec.com | -\n通用 | - | importacion@esemec.com | -\n通用 | - | logistica@esemec.com | -\n通用 | - | contabilidad@esemec.com | -"
    },
    {
        "recordId":  "recvnicJcOYzeJ",
        "companyName":  "AMPS Electric Trading",
        "country":  "沙特阿拉伯",
        "website":  "https://www.saudi.ampsqr.com",
        "existingEmail":  "contact@ampsqr.com",
        "contactsCard":  "通用 | - | contact@ampsqr.com | +97477317712"
    },
    {
        "recordId":  "recvnirsSUnO8z",
        "companyName":  "شركة الإنشاءات الكهربائية (Electrical Construction Company – ECCO)",
        "country":  "利比亚",
        "website":  "https://www.ecco.ly",
        "existingEmail":  "info@ecco.ly",
        "contactsCard":  "通用 | - | info@ecco.ly | -"
    },
    {
        "recordId":  "recvnigYEzE7Hv",
        "companyName":  "Zaporozhtransformator (ZTR) PJSC",
        "country":  "乌克兰",
        "website":  "https://ztr.ua",
        "existingEmail":  "office@ztr.ua",
        "contactsCard":  "Igor Kleyner | CEO | - | -\nAlexander Zvozdochkin | Sales Director | - | -\n通用 | - | office@ztr.ua | -"
    },
    {
        "recordId":  "recvni9FGqQlhb",
        "companyName":  "EGYPTROL (Egypt Engineering Services S.A.E.)",
        "country":  "埃及",
        "website":  "https://www.egyptrol.com",
        "existingEmail":  "egyptrol@egyptrol.com",
        "contactsCard":  "通用 | - | egyptrol@egyptrol.com | -\nMohamad Zaki | Founder \u0026 Managing Director | - | -\nAhmed Sobh | Sales Manager | - | -\nMohamed Refaat | Contracts \u0026 Projects Director | - | -\nGomaa Elgazar | Head of Commissioning \u0026 Operation | - | -"
    },
    {
        "recordId":  "recvnilDYuCDKZ",
        "companyName":  "MGS Menti Global Service Sarl",
        "country":  "喀麦隆",
        "website":  "https://mgs-cm.com",
        "existingEmail":  "contact@mgs-cm.com",
        "contactsCard":  "通用 | - | contact@mgs-cm.com | -"
    },
    {
        "recordId":  "recvnigYEzQhh8",
        "companyName":  "Bastion LTD",
        "country":  "格鲁吉亚",
        "website":  "https://bastion.ge",
        "existingEmail":  "info@bastion.ge",
        "contactsCard":  "通用 | - | info@bastion.ge | -"
    },
    {
        "recordId":  "recvnicJcOyMIM",
        "companyName":  "Larsen \u0026 Toubro Limited – ECC Division (L\u0026T Construction)",
        "country":  "阿联酋",
        "website":  "https://www.lntecc.com",
        "existingEmail":  "info@lntecc.com",
        "contactsCard":  "通用 | - | info@lntecc.com | -"
    },
    {
        "recordId":  "recvnigYEztBep",
        "companyName":  "KTC ENERJİ ELEKTRİK DIŞ TİC. A.Ş.",
        "country":  "土耳其",
        "website":  "https://www.ktcelektrik.com.tr",
        "existingEmail":  "sales@ktcelektrik.com.tr",
        "contactsCard":  "通用 | - | info@ktcelektrik.com.tr | -\n通用 | - | sales@ktcelektrik.com.tr | -"
    },
    {
        "recordId":  "recvni9FGqFX9W",
        "companyName":  "Chip Expert",
        "country":  "摩洛哥",
        "website":  "https://www.chipexpert.ma",
        "existingEmail":  "info@chipexpert.ma",
        "contactsCard":  "通用 | - | info@chipexpert.ma | +212607380380"
    },
    {
        "recordId":  "recvni8IRJtcVG",
        "companyName":  "IPC Engineering and Construction Joint Stock Company (IPC E\u0026C)",
        "country":  "越南",
        "website":  "https://ipcenc.com.vn/en/",
        "existingEmail":  "info@ipcenc.com.vn",
        "contactsCard":  "通用 | - | info@ipcenc.com.vn | -\nSon Tran | Sales and Marketing Manager | - | -\nTu Nguyen | Business and Project Development Director | - | -\nTran Phuong | Procurement Specialist | - | -"
    },
    {
        "recordId":  "recvnhHDSQXKts",
        "companyName":  "Alageum Electric",
        "country":  "哈萨克斯坦",
        "website":  "https://alageum.com",
        "existingEmail":  "sales@alageum.com",
        "contactsCard":  "通用 | - | sales@alageum.com | -\n通用(阿拉木图) | - | almaty@alageum.com | -\n通用(阿克套) | - | aktau@alageum.com | -\n通用(阿特劳) | - | atyrau@alageum.com | -\n通用(希姆肯特) | - | info.shymkent@alageum.com | -\n通用(卡拉干达) | - | karaganda@alageum.com | -\n通用(PR) | - | pr@alageum.com | -\nNurzhan Stvaev | Chairman of the Board (董事长) | - | -"
    },
    {
        "recordId":  "recvninCcwJbnw",
        "companyName":  "TRAFOMEN S.A.",
        "country":  "阿根廷",
        "website":  "https://trafomen.com.ar",
        "existingEmail":  "info@trafomen.com.ar",
        "contactsCard":  "通用 | - | info@trafomen.com.ar | -\nMartin Paparini | Encargado de Laboratorio | - | -\nOscar Arriagada | Supervisor de Producción | - | -"
    },
    {
        "recordId":  "recvni9FGqMTzT",
        "companyName":  "Ivoire Electric",
        "country":  "科特迪瓦",
        "website":  "https://www.ivoireelectric.com",
        "existingEmail":  "",
        "contactsCard":  "通用 | - | - | -"
    },
    {
        "recordId":  "recvnicJcOMBJX",
        "companyName":  "Trans Light Electricals LLC",
        "country":  "阿联酋",
        "website":  "https://translight.me",
        "existingEmail":  "sales@translight.me",
        "contactsCard":  "Shabbir Barbhaya | Sales Director | - | -\nAvani Salimkumar | Administrative Assistant | - | -\n通用 | - | sales@translight.me | -"
    }
]

phase('个人邮箱挖掘')

const results = await pipeline(
  companies,
  (c) => agent(
    `你是外贸联系人研究员，任务：为以下公司找到**具名负责人的个人工作邮箱**（firstname.lastname@ 格式优先）。

公司名：${c.companyName}
国家：${c.country}
官网：${c.website || '未知'}
现有通用邮箱（已有，不需要重复）：${c.existingEmail || '无'}
现有联系人（已有姓名但缺邮箱）：
${c.contactsCard || '无'}

【搜索策略，按顺序执行】

1. LinkedIn 搜索（最优先）
   搜索词：site:linkedin.com/in "${c.companyName}" "procurement" OR "purchasing" OR "purchase manager" OR "general manager" OR "project manager" OR "sales manager"
   搜索词2："${c.companyName}" linkedin procurement manager email
   目标：找到采购经理、总经理、项目经理的姓名和职务

2. 公司官网团队/关于页面
   访问官网的 /about、/team、/contact、/management 页面
   寻找员工姓名、职务、直接邮箱

3. 邮箱格式推断（有官网域名时使用）
   如果从步骤1-2找到了姓名但没有直接邮箱：
   - 确认域名（如 @example.com）
   - 搜索："${c.companyName}" "[姓名]" email
   - 常见格式：firstname.lastname@domain / f.lastname@domain / firstname@domain

4. 其他公开渠道
   搜索：${c.companyName} ${c.country} "procurement" OR "purchase" email contact
   搜索：${c.companyName} ${c.country} site:kompass.com OR site:europages.com

【输出格式（contactsCard）】
每行一个联系人：姓名 | 职务 | 邮箱 | WhatsApp
- 有姓名但没找到邮箱：姓名 | 职务 | - | -
- 具名联系人放在通用邮箱前面
- 保留现有通用邮箱：通用 | - | ${c.existingEmail || ''} | -
- 禁止编造邮箱，不确定就填"-"

【email 字段】填最优先的个人邮箱（firstname.lastname@格式），找不到则填 ${c.existingEmail || '-'}

recordId 必须是：${c.recordId}`,
    {
      label: c.companyName.substring(0, 40),
      phase: '个人邮箱挖掘',
      schema: SCHEMA,
    }
  )
)

const valid = results.filter(Boolean)
log(`完成 ${valid.length}/${companies.length} 家`)
return { results: valid, total: companies.length, success: valid.length }
