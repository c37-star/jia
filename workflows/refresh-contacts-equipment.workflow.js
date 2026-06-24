export const meta = {
  name: 'refresh-contacts-equipment',
  description: '为755家客户重新采集联系方式和设备标签',
  phases: [
    { title: '联系方式 & 设备标签采集' },
  ],
}

const CONTACT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    recordId:      { type: 'string' },
    contactsCard:  { type: 'string' },
    email:         { type: 'string' },
    whatsapp:      { type: 'string' },
    equipmentLabel:{ type: 'string' },
    website:       { type: 'string' },
  },
  required: ['recordId', 'equipmentLabel'],
}

const companies = [
    {
        "country":  "尼日利亚",
        "companyName":  "Elektrint (Nigeria) Limited",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhxt0zvlkK"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Energo Nigeria Ltd.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zwjFA"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Nova Transformer Services Ltd",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhxt0za7V8"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Etco Nigeria",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zfaEv"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Chris-Ejik Group",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhxt0ziJY6"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Elsan Transformers Ltd",
        "eqType":  "配变、主变、新能源箱变",
        "website":  "",
        "recordId":  "recvnhxt0ztBhA"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "AirFreak Nigeria Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zmFUq"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Aklab Nigeria Limited",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhxt0zS3uF"
    },
    {
        "country":  "南非",
        "companyName":  "ACTOM (Pty) Ltd",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhxt0zQpKN"
    },
    {
        "country":  "南非",
        "companyName":  "Vandercon (Pty) Ltd",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zk89Y"
    },
    {
        "country":  "南非",
        "companyName":  "Power Transformers",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zbWxR"
    },
    {
        "country":  "南非",
        "companyName":  "Africa Switchgear (Pty) Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zVB4B"
    },
    {
        "country":  "南非",
        "companyName":  "Tristar Electrical",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zTzY3"
    },
    {
        "country":  "南非",
        "companyName":  "Bamboo Rock",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zLjRS"
    },
    {
        "country":  "南非",
        "companyName":  "RenewEPC",
        "eqType":  "新能源箱变",
        "website":  "",
        "recordId":  "recvnhxt0zLtLo"
    },
    {
        "country":  "南非",
        "companyName":  "High Voltage Technology SA (Pty) Ltd",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnhxt0zSljb"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "ТОО Спецэлектра",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQj1si"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "ТОО «АЭМЗ»",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQND1z"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "ROOQ Electric Group Co., Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQhxjE"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "ANKA Global Group LLP",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQo8Ia"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "Engineering Procurement Services (EPS Ltd)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQWJ79"
    },
    {
        "country":  "哈萨克斯坦",
        "companyName":  "Alageum Electric",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQXKts"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "O\u0027zelektroapparat-Electroshield JSC",
        "eqType":  "主变、配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnhHDSQtF0S"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "THE TIMES ENERGY GROUP (LLC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQXMKG"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "TOSHELECTROAPPARAT LLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQRXZN"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "JSC Chirchik Transformer Plant",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQh7mh"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "ООО \"Elite Power System\"",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnhHDSQYvM7"
    },
    {
        "country":  "乌兹别克斯坦",
        "companyName":  "MEGA TRANS ENERGY. LTD",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnhHDSQ1Q01"
    },
    {
        "country":  "越南",
        "companyName":  "PC1 Group Joint Stock Company (formerly Power Construction JSC No.1 / PCC1)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJwM8w"
    },
    {
        "country":  "越南",
        "companyName":  "Power Engineering Consulting Joint Stock Company 2 (PECC2)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJwQhJ"
    },
    {
        "country":  "越南",
        "companyName":  "LILAMA Corporation",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJLEyt"
    },
    {
        "country":  "越南",
        "companyName":  "IPC Engineering and Construction Joint Stock Company (IPC E\u0026C)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJtcVG"
    },
    {
        "country":  "越南",
        "companyName":  "Vietnam Electric Construction Joint Stock Corporation (VNECO)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJPg2q"
    },
    {
        "country":  "越南",
        "companyName":  "Song Da Corporation JSC",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJsnOO"
    },
    {
        "country":  "越南",
        "companyName":  "Power Engineering Consulting Joint Stock Company 1 (PECC1 / EVNPECC1)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJ80fM"
    },
    {
        "country":  "越南",
        "companyName":  "TTCL Vietnam Corporation Limited (TVC)",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvni8IRJJgLh"
    },
    {
        "country":  "越南",
        "companyName":  "Vietnam Electrical Equipment Trading and Distribution Corporation (VETD)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJW9XG"
    },
    {
        "country":  "越南",
        "companyName":  "Thai Son Bac Electric Equipment Trading Company Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJzy4x"
    },
    {
        "country":  "越南",
        "companyName":  "LGMEC Investment Joint Stock Company",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJ71t6"
    },
    {
        "country":  "越南",
        "companyName":  "Hanoi Transformer Manufacture and Electrical Equipment JSC (CTC Group)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJTyKc"
    },
    {
        "country":  "越南",
        "companyName":  "LS ELECTRIC Vietnam",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJPQzz"
    },
    {
        "country":  "越南",
        "companyName":  "MBT Electrical Equipment Joint Stock Company",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJn3l5"
    },
    {
        "country":  "越南",
        "companyName":  "Hanshin Electronics and Electromechanics Trading Manufacturing Company Limited (HANSINCO)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJk1ZX"
    },
    {
        "country":  "越南",
        "companyName":  "Vietnam Electrical Equipment Corporation (GELEX)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJkNq3"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT PLN Nusantara Power Construction",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJuU2D"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Rekadaya Elektrika",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJwh1K"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Inti Karya Persada Tehnik (IKPT)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJy3JM"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Barata Indonesia (Persero)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJqXGN"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Kutilang Paksi Mas (KPM)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJOGLo"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Rekayasa Industri (REKIND)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJncGi"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT. Bintang Energi Sejati",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJmBWB"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Indopower International (IPI)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJ7mxH"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Omni Electrindo",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJHNx3"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Sentra Elektrikal Prima",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJZzJ6"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Maju Jaya Prima Perkasa",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJh3Lb"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Sentra Elektrik Indonesia (SEI)",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvni8IRJuq6F"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Riasarana Electrindo",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJT8wd"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT. Perkasa Adi Daya Indonesia (PADI Electric)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJCa2R"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT Elsewedy Electric Indonesia",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJp3cF"
    },
    {
        "country":  "印度尼西亚",
        "companyName":  "PT. Hikmah Jaya Sentosa",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni8IRJbyqV"
    },
    {
        "country":  "泰国",
        "companyName":  "CHC Engineering Co., Ltd.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJmOxs"
    },
    {
        "country":  "泰国",
        "companyName":  "Italthai Engineering Company Limited (ITE)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJhNvY"
    },
    {
        "country":  "泰国",
        "companyName":  "PWH (Thailand) Co., Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJJvxU"
    },
    {
        "country":  "泰国",
        "companyName":  "Thai Jurong Engineering Limited (TJEL)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJuIL6"
    },
    {
        "country":  "泰国",
        "companyName":  "TTCL Public Company Limited (Toyo-Thai Corporation)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJIEca"
    },
    {
        "country":  "泰国",
        "companyName":  "Thai Meidensha Co., Ltd.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJnIfH"
    },
    {
        "country":  "泰国",
        "companyName":  "Sino-Thai Engineering \u0026 Construction Public Company Limited (STECON)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJLAdB"
    },
    {
        "country":  "泰国",
        "companyName":  "Greenergy (Thailand) Co., Ltd.",
        "eqType":  "新能源箱变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJnkxF"
    },
    {
        "country":  "泰国",
        "companyName":  "Tirathai Public Company Limited",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvni8IRJnN2x"
    },
    {
        "country":  "泰国",
        "companyName":  "Ekarat Engineering Public Company Limited",
        "eqType":  "配变、主变",
        "website":  "",
        "recordId":  "recvni8IRJS5y4"
    },
    {
        "country":  "泰国",
        "companyName":  "QTC Energy Public Company Limited",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJjaaa"
    },
    {
        "country":  "泰国",
        "companyName":  "Thai Maxwell Electric Co., Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJxwwi"
    },
    {
        "country":  "泰国",
        "companyName":  "Charoenchai Transformer Co., Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJGPMI"
    },
    {
        "country":  "泰国",
        "companyName":  "SAHABHANT ELECTRIC CO.,LTD.",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvni8IRJaKc2"
    },
    {
        "country":  "泰国",
        "companyName":  "Thai Patanakit Transformer Co., Ltd.",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvni8IRJjuFU"
    },
    {
        "country":  "泰国",
        "companyName":  "ACME Insulation Co., Ltd.",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvni8IRJJf2g"
    },
    {
        "country":  "马来西亚",
        "companyName":  "AMBC Transmission Sdn. Bhd.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJkYmr"
    },
    {
        "country":  "马来西亚",
        "companyName":  "MN Holdings Berhad",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJfEZr"
    },
    {
        "country":  "马来西亚",
        "companyName":  "PESTEC International Berhad (formerly PESTECH International Berhad)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJ5wd6"
    },
    {
        "country":  "马来西亚",
        "companyName":  "TNB Engineering Corporation Sdn Bhd",
        "eqType":  "主变、成套设备、配变",
        "website":  "",
        "recordId":  "recvni8IRJjmEj"
    },
    {
        "country":  "马来西亚",
        "companyName":  "EPC Synergy Sdn Bhd",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJABw4"
    },
    {
        "country":  "马来西亚",
        "companyName":  "YPN Electrical Engineering \u0026 Construction (Sarawak) Sdn Bhd",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJKjyu"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Cypark Resources Berhad",
        "eqType":  "主变、新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJYdtM"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Equator Engineering Sdn. Bhd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJKBOP"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Tectra Sdn Bhd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJO4ka"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Khind Electrical (Malaysia) Sdn Bhd",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJRbO0"
    },
    {
        "country":  "马来西亚",
        "companyName":  "SME Electric Sdn. Bhd.",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvni8IRJpNKj"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Ecotrafo Energy Sdn. Bhd.",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJlkZO"
    },
    {
        "country":  "马来西亚",
        "companyName":  "TAMCO Switchgear (Malaysia) Sdn Bhd",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvni8IRJHdyM"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Chint Malaysia (Alpha Automation (Selangor) Sdn Bhd)",
        "eqType":  "配变、成套设备、新能源箱变、其他",
        "website":  "",
        "recordId":  "recvni8IRJcjIH"
    },
    {
        "country":  "马来西亚",
        "companyName":  "EWT Transformer Sdn Bhd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJuiz8"
    },
    {
        "country":  "马来西亚",
        "companyName":  "Lim Kim Hai Electric (M) Sdn Bhd (LKH Electric)",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvni8IRJHvtg"
    },
    {
        "country":  "菲律宾",
        "companyName":  "MIESCOR (Meralco Industrial Engineering Services Corporation)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni8IRJsLv4"
    },
    {
        "country":  "菲律宾",
        "companyName":  "ElecSys Power (EPC) Corporation",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJ4WlI"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Powertech Substation Services, Inc. (PSSI)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJ4Pn7"
    },
    {
        "country":  "菲律宾",
        "companyName":  "EPC \u0026 I Corporation",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJHGeb"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Fujian Electric Power Engineering Company (Philippines) Inc. (FEPEC / PowerChina Fujian)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJwu3p"
    },
    {
        "country":  "菲律宾",
        "companyName":  "First Philec Inc.",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvni8IRJhHe1"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Controlgear Electric Corporation",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvni8IRJIi9G"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Power Equipment \u0026 Supplies, Inc. (PESIN)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni8IRJBfr6"
    },
    {
        "country":  "菲律宾",
        "companyName":  "A Plus Power Solution Corporation (APSC)",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvni8IRJ05eK"
    },
    {
        "country":  "菲律宾",
        "companyName":  "RB Velasco Power Systems Company",
        "eqType":  "配变、主变",
        "website":  "",
        "recordId":  "recvni8IRJw7dH"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Direct Electrix Equipment Corporation",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJuLPq"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Wescor Transformer Corporation",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJtuyU"
    },
    {
        "country":  "菲律宾",
        "companyName":  "Celeasco (Communications Electrical Equipment \u0026 Supply Co., Inc.)",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvni8IRJWQNx"
    },
    {
        "country":  "菲律宾",
        "companyName":  "McGraw Engineering",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni8IRJkzPp"
    },
    {
        "country":  "加纳",
        "companyName":  "Wilkins Engineering Limited",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGq2qbK"
    },
    {
        "country":  "加纳",
        "companyName":  "THERMOTECH Engineering and Projects",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqXuMK"
    },
    {
        "country":  "加纳",
        "companyName":  "IPSL Ghana Limited",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGq71x5"
    },
    {
        "country":  "加纳",
        "companyName":  "Powa Systems Engineering and Electrical Services Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqdTw4"
    },
    {
        "country":  "加纳",
        "companyName":  "T\u0026D Power Solutions Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqfwou"
    },
    {
        "country":  "加纳",
        "companyName":  "Sienna Services",
        "eqType":  "成套设备、配变、主变",
        "website":  "",
        "recordId":  "recvni9FGqkDB2"
    },
    {
        "country":  "加纳",
        "companyName":  "Demdok Ghana Limited",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGq0oOr"
    },
    {
        "country":  "加纳",
        "companyName":  "Energy Synergies Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqTaEA"
    },
    {
        "country":  "加纳",
        "companyName":  "Services Merchandize Limited (SML Ghana)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvni9FGqGVtQ"
    },
    {
        "country":  "加纳",
        "companyName":  "Nesstra Ghana Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqatYM"
    },
    {
        "country":  "加纳",
        "companyName":  "KGC Electricals",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqhY4S"
    },
    {
        "country":  "加纳",
        "companyName":  "AGENDA Commercial Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq7JWf"
    },
    {
        "country":  "加纳",
        "companyName":  "Reroy Cables Limited",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqzIiP"
    },
    {
        "country":  "加纳",
        "companyName":  "Tropical Cable \u0026 Conductor Ltd",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqTQg3"
    },
    {
        "country":  "加纳",
        "companyName":  "Grand Pacific Limited",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqZ027"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "PowerGen Technologies Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqLeUa"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Burhani Engineers Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqpQPR"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Polyphase Systems Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqzD8k"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Empower Installation Contractors Limited",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGq8YMw"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Ezeetec Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqrGUT"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "International Energy Technik Limited (IET Africa)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqZ17d"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Central Electricals International Limited (CEIL)",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGqKYFM"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Jumba Engineering Services Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqWvwM"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Nabico Enterprises Limited",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqCdza"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Power Controls Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqF2PM"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Thames Electricals Ltd",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqBwuZ"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Tronic Kenya",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqC8T0"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Electric Link Pan Africa Limited",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqZcLg"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Costwise Electricals Limited",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqSVry"
    },
    {
        "country":  "肯尼亚",
        "companyName":  "Prologic Technologies",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqA8zl"
    },
    {
        "country":  "安哥拉",
        "companyName":  "ProMarks",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqbT3s"
    },
    {
        "country":  "安哥拉",
        "companyName":  "ProRedes Utilities SA",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqRYLp"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Electro Force",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqUNuH"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Elektra - Electricidade e Águas de Angola, Lda",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni9FGq2P1J"
    },
    {
        "country":  "安哥拉",
        "companyName":  "ANGOTRAFO - Empresa de Construção e Electricidade",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqVNE1"
    },
    {
        "country":  "安哥拉",
        "companyName":  "COMATEL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqDFq8"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Isolux Corsan, S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqKdip"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Gesto-Energia S.A. (Gesto Energy)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqTBwa"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Siluz Angola",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGq8dRt"
    },
    {
        "country":  "安哥拉",
        "companyName":  "EQUIPAFRO ANGOLA - Representações Comerciais, Comércio Geral, Importação e Exportação, Lda.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqw1js"
    },
    {
        "country":  "安哥拉",
        "companyName":  "MND ELECTRICAL SOLUTIONS",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqfgyz"
    },
    {
        "country":  "安哥拉",
        "companyName":  "ESTPOR – Electricidade e Automação Industrial, Lda",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGquWib"
    },
    {
        "country":  "安哥拉",
        "companyName":  "Electro Panga – Comercialização de Material Eléctrico, Lda.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGq9vyX"
    },
    {
        "country":  "安哥拉",
        "companyName":  "South Delta Grupo",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqqso9"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Grid Energy Company (GEC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqf1gh"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "EC2I",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqI5YJ"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Cegelec Maroc (VINCI Energies)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni9FGqswrd"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Clemessy Maroc (Eiffage Énergie Systèmes / RMT)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni9FGqK1Es"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "ENERGY TRANSFO",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqBkQv"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Jet Contractors",
        "eqType":  "新能源箱变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGq0KtU"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Jet Energy",
        "eqType":  "新能源箱变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqZ9Kh"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "MAXTRON MAROC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqrTw3"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "MATRELEC SARL",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqBwAD"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "SOFAMEL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqXjDj"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "SOFA Maroc (Société de Fourniture d\u0027Appareillage)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvni9FGqxPFW"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "CENELEC MAROC",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqx38B"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Elumira SARL",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvni9FGqlI7g"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "SOTELEC S.A.R.L.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqyL5A"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "Chip Expert",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqFX9W"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "ENROTEC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqZ7Bx"
    },
    {
        "country":  "摩洛哥",
        "companyName":  "VISIONAIR TECH (Visionair Maroc)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqpZew"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "BESCAT GROUP",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqbT95"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "Phoenix Technologie \u0026 Services",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqC22B"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "GELEC INDUSTRIE SARL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqMRfk"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "Bouygues E\u0026S Côte d\u0027Ivoire",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqwRdj"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "ABC Contracting (ABC IN AFRICA)",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvni9FGqEm81"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "IGE Industrie (Ivoire Génie Electrique Industriel)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqGrzG"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "IR3T (Ivoirienne de Régulation de Tension et Travaux Transformateurs)",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvni9FGqHHiB"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "EGEBI Côte d\u0027Ivoire",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq5nLT"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "SOCOMELEC IVOIRE (Société Commerciale de Matériels Électriques)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqpyen"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "SOGELUX (Société Générale d\u0027Électricité de Luxe)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqlI7e"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "Ivoire Electric",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqMTzT"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "DMEIB SARL (Distribution de Matériel Électrique Industriel et Bâtiment)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvni9FGqz1q9"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "AL JAWAD SARL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq61GQ"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "SONERGIE-CI",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqlfov"
    },
    {
        "country":  "科特迪瓦",
        "companyName":  "Le Grand Bâtiment",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqeazr"
    },
    {
        "country":  "埃及",
        "companyName":  "Elsewedy Electric",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvni9FGq7Gv0"
    },
    {
        "country":  "埃及",
        "companyName":  "Orascom Construction PLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqJvOn"
    },
    {
        "country":  "埃及",
        "companyName":  "Electro Tharwat",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGql0et"
    },
    {
        "country":  "埃及",
        "companyName":  "EGYPTROL (Egypt Engineering Services S.A.E.)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqQlhb"
    },
    {
        "country":  "埃及",
        "companyName":  "XD-EGEMAC High Voltage Electric Equipment Co., Ltd",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqWPRc"
    },
    {
        "country":  "埃及",
        "companyName":  "EMEC (Egyptian Mechanical and Electrical Contractors)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqA7id"
    },
    {
        "country":  "埃及",
        "companyName":  "PGESCo (Power Generation Engineering and Services Company)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqWAr5"
    },
    {
        "country":  "埃及",
        "companyName":  "El Nasr Transformers and Electrical Products Co. (ElMaco)",
        "eqType":  "主变、配变、其他",
        "website":  "",
        "recordId":  "recvni9FGqQHpg"
    },
    {
        "country":  "埃及",
        "companyName":  "EGYTRAFO Group",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq61UL"
    },
    {
        "country":  "埃及",
        "companyName":  "2M Electric Group for Electrical Industries",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq2RSn"
    },
    {
        "country":  "埃及",
        "companyName":  "Warco Engineering \u0026 Trading",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGqZhdu"
    },
    {
        "country":  "埃及",
        "companyName":  "MEETCO - Middle East Engineering \u0026 Trading Co.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvni9FGq3H6x"
    },
    {
        "country":  "埃及",
        "companyName":  "iPower for Electrical Service \u0026 Supplies",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvni9FGqGmA8"
    },
    {
        "country":  "埃及",
        "companyName":  "TEPCO Group (Technical Electricity \u0026 Power Company)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvni9FGqJ6OW"
    },
    {
        "country":  "印度",
        "companyName":  "Kalpataru Projects International Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLIA2p"
    },
    {
        "country":  "印度",
        "companyName":  "Hartek Group",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLEM6j"
    },
    {
        "country":  "印度",
        "companyName":  "Bajel Projects Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLgbYA"
    },
    {
        "country":  "印度",
        "companyName":  "KEC International Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLSwVU"
    },
    {
        "country":  "印度",
        "companyName":  "Vikran Engineering Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLlzGg"
    },
    {
        "country":  "印度",
        "companyName":  "Power Mech Projects Limited",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicuhLyxyV"
    },
    {
        "country":  "印度",
        "companyName":  "ProElectric Projects (P) Limited",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLrjcR"
    },
    {
        "country":  "印度",
        "companyName":  "Akuntha Projects Private Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLjvUl"
    },
    {
        "country":  "印度",
        "companyName":  "Greentech Power Solutions",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLNXzv"
    },
    {
        "country":  "印度",
        "companyName":  "Integrated Marketing Inc",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLpod5"
    },
    {
        "country":  "印度",
        "companyName":  "Maruti Sales Corporation",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLLXUF"
    },
    {
        "country":  "印度",
        "companyName":  "Arun Enterprises (iPower)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLtbtC"
    },
    {
        "country":  "印度",
        "companyName":  "Expel Prosys Private Limited",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicuhLOO0K"
    },
    {
        "country":  "印度",
        "companyName":  "Voltamp Electricals Pvt. Ltd.",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL3F6n"
    },
    {
        "country":  "印度",
        "companyName":  "ABC Transformers Private Limited",
        "eqType":  "主变、配变、成套设备、新能源箱变、其他",
        "website":  "",
        "recordId":  "recvnicuhLEzPU"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Energypac Engineering Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLAqnV"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Reverie Power \u0026 Automation Engineering Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL0BYb"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "POWERtrac Group",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL3tRb"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Constant Power Solution Limited (CPSL)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL4N8m"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Power System Development Company (PSDC)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLB9jU"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Capital Powertech",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLF8ze"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "ARMA Electric Company",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicuhLikjZ"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Transpower Engineering Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL0ftR"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Hashem Electric Co. Ltd. (HEC)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLmXlz"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Energy Plus Electric",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicuhLAaia"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Saif Powertec Limited",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicuhLqZQT"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Bangla Power (AB Power Engineering Ltd.)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLTT2j"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Orient Power \u0026 Engineering Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLX7Pd"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "Basic Power Engineering Limited (BPEL)",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnicuhLoHwE"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "AB Power Engineering Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL2HU2"
    },
    {
        "country":  "孟加拉国",
        "companyName":  "MegaStar Bangladesh Ltd.",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicuhLIzDA"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Pak Elektron Limited (PEL)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLD2c8"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "NETRACON Technologies (Pvt.) Ltd.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLug1A"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Voltech",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLWeD3"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Ayk (Pvt.) Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLKQiN"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Pan Power International (Pvt.) Ltd.",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnicuhLpxFm"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Pyramid Consulting \u0026 Engineering Services",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLk6oZ"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "National Engineering Services Pakistan (NESPAK)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLIrSJ"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Albario Engineering (Pvt) Ltd. (AEPL)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLvOgY"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Rizwan Trade Linkers (RTL)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicuhLbZ8Q"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Electric Gear Corporation (PVT) LTD",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLKyBC"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "MISAAF Energy (Pvt.) Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLq75m"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Elmetec (Pvt.) Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLfpRk"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Bilal Switchgear Engineering (Pvt) Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLjmWt"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "Trafo Link (Pvt) Ltd",
        "eqType":  "配变、主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnicuhLHkXj"
    },
    {
        "country":  "巴基斯坦",
        "companyName":  "ZB \u0026 Sons Services (Pvt) Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLyXOj"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Ceylex Engineering (Pvt) Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLVb4X"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "LTL Holdings Limited (LTL Transformers)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL23G9"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Diesel \u0026 Motor Engineering PLC (DIMO)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLlCFl"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Hayleys Fentons Limited",
        "eqType":  "新能源箱变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLIuX9"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "New Royal Electricals (Pvt) Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhL3Ees"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "SENOK Trade Combine (Pvt) Ltd – SENOK Energy",
        "eqType":  "新能源箱变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLRXC0"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "ATSL International (Pvt) Ltd",
        "eqType":  "",
        "website":  "",
        "recordId":  "recvnicuhLosUW"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Alta Vision (Pvt) Ltd (AVS)",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnicuhLEhZq"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "LTL Transformers (Pvt) Ltd",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicuhLcguu"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "ETAL GROUP PVT LTD",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicuhL0SPo"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Everbolt Engineering (Pvt) Ltd",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicuhLSj0M"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "MAGLINE SWITCH BOARDS PVT LTD",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicuhLclzU"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Ilukkumbura Industrial Automation Pvt Ltd",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicuhLX7Yc"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "KIK Lanka (Pvt) Ltd",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicuhLoiFK"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "T \u0026 R Power Engineering Pvt Ltd",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicuhLRsr9"
    },
    {
        "country":  "斯里兰卡",
        "companyName":  "Assidua Technologies (Pvt) Ltd",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicuhLNEik"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Al-Sharif Group \u0026 KEC Ltd. Co. (ASKEC)",
        "eqType":  "主变、成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcOdPQe"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Al Sharif Contracting (ASC) – Al Sharif Group",
        "eqType":  "主变、成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcOzYmj"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Advanced Energy Company (AECC) – MASCO Group",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnicJcOMt19"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Energy \u0026 Power Contracting Co. Ltd. (EPC / EPE)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOyT5J"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Algihaz Contracting – Algihaz Holding",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcORnFY"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "alfanar Projects (Alfanar Group)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOV3Mz"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "EECC KSA (EECC Contracting)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOWuLU"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Mohammed Ali Al-Swailem Group (MASCO)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcORo4S"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "alfanar (Al Fanar Company)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOZ2l4"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Wahah Electric Supply Company of Saudi Arabia Ltd. (WESCOSA)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcORS45"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "The Saudi Transformers Company Ltd. (STC)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOO2DI"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Arabian Transformers Co. (ATC)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOLri8"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "The International Electrical Products Company (TIEPCO)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOrfgP"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Mansour Al-Mosaid Co. For Trading \u0026 Contracting (MMGroup)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOMTuI"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "Al-Babtain Power \u0026 Telecommunication Co.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcO3FEh"
    },
    {
        "country":  "沙特阿拉伯",
        "companyName":  "AMPS Electric Trading",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOYzeJ"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Emirates Electrical Engineering LLC (EEE)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOiWP7"
    },
    {
        "country":  "阿联酋",
        "companyName":  "SCAN Electromechanic Cont. Co. LLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOkNXW"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Extra High Voltage Electromechanical Contracting LLC (EHVEMC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOwOra"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Al-Mostajed Technologies Co. LLC",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcO6WB0"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Power Connect Electro-Mechanical Contracting Co.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOTODc"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Prime Electrical Contracting Co. LLC",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnicJcOLW6A"
    },
    {
        "country":  "阿联酋",
        "companyName":  "PESCO Emirates Electrical Services \u0026 Contracting LLC",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnicJcOqMfF"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Larsen \u0026 Toubro Limited – ECC Division (L\u0026T Construction)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnicJcOyMIM"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Al Budoor Transformers",
        "eqType":  "主变、配变、其他",
        "website":  "",
        "recordId":  "recvnicJcO0INF"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Emirates Transformer \u0026 Switchgear Limited (ETS)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOJnt9"
    },
    {
        "country":  "阿联酋",
        "companyName":  "EUROGULF Transformer FZE",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOj7ti"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Abdulla Al Madani Trading Company LLC (AAMTC)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOfuQR"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Al Arz Electrical Ware Trading",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcO5lmI"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Trans Light Electricals LLC",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicJcOMBJX"
    },
    {
        "country":  "阿联酋",
        "companyName":  "Assent Trading",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOKGDa"
    },
    {
        "country":  "阿联酋",
        "companyName":  "UB Emirates LLC",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOiG2Z"
    },
    {
        "country":  "伊拉克",
        "companyName":  "North Power Company General Contracting Ltd. (NPC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOXgtd"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Shamara Holding Group",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOS5N9"
    },
    {
        "country":  "伊拉克",
        "companyName":  "UniTech EPC Solutions",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvnicJcOclBB"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Iraq Gates Contracting Company (IGCC)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcO1TyG"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Delta East Limited",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcOkFno"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Iraq Technology for General Contracting LLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOTKsh"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Petromeen Engineering Design, Trading \u0026 General Contracting LLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcO63jV"
    },
    {
        "country":  "伊拉克",
        "companyName":  "ALTCOM Iraq",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvnicJcOn41N"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Iraqi Ander Co. for General Trading Ltd.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcObwNi"
    },
    {
        "country":  "伊拉克",
        "companyName":  "AL-HANDASYA for Electrical Industries",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcOClBO"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Al Rasikh Company for Trading \u0026 Commercial Agencies Ltd.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOdamN"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Al-Noor Company for Electrical Services Ltd. (NES)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOIABs"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Service Energy",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOE0Ht"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Karam Group Inc.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOqmgT"
    },
    {
        "country":  "伊拉克",
        "companyName":  "Al-Sard General Trading Company (Sardco)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcO8ZsO"
    },
    {
        "country":  "约旦",
        "companyName":  "Energy Contracting (ET)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOo50p"
    },
    {
        "country":  "约旦",
        "companyName":  "Green Sources Investment (GSI)",
        "eqType":  "新能源箱变、配变、主变",
        "website":  "",
        "recordId":  "recvnicJcOOQn9"
    },
    {
        "country":  "约旦",
        "companyName":  "Nashwan for Energy Solutions",
        "eqType":  "新能源箱变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcObB3L"
    },
    {
        "country":  "约旦",
        "companyName":  "Millennium Energy Industries (MEI Solar)",
        "eqType":  "新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOIj6H"
    },
    {
        "country":  "约旦",
        "companyName":  "Ishraq Energy",
        "eqType":  "新能源箱变",
        "website":  "",
        "recordId":  "recvnicJcOZEun"
    },
    {
        "country":  "约旦",
        "companyName":  "Ampere Co. (Ampere for Renewable Energy)",
        "eqType":  "",
        "website":  "",
        "recordId":  "recvnicJcOGmzn"
    },
    {
        "country":  "约旦",
        "companyName":  "Mechanical Engineers \u0026 Contractors (MEC)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOqJNn"
    },
    {
        "country":  "约旦",
        "companyName":  "Shuaa Energy (SDCO - Al-Doha for Energy Systems Services Co.)",
        "eqType":  "新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOoL5y"
    },
    {
        "country":  "约旦",
        "companyName":  "Trans Jordan for Electromechanical Supplies Co.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOBWSa"
    },
    {
        "country":  "约旦",
        "companyName":  "Electrical Equipment Industries Company (ELICO Transformers)",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvnicJcOrsLO"
    },
    {
        "country":  "约旦",
        "companyName":  "Davos for Electrical Systems \u0026 Supplies",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOCocQ"
    },
    {
        "country":  "约旦",
        "companyName":  "Jordan Anwar Est. for Equipment \u0026 Raw Materials",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOndf9"
    },
    {
        "country":  "约旦",
        "companyName":  "Saraya Trading Group",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcO59Zs"
    },
    {
        "country":  "约旦",
        "companyName":  "Jordan Bautak Company (JBC)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcON98u"
    },
    {
        "country":  "约旦",
        "companyName":  "Industrial Techniques Engineering Electro Mechanical Company (ITECo)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOSDOT"
    },
    {
        "country":  "约旦",
        "companyName":  "Haider Murad Group (HMG)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOemc2"
    },
    {
        "country":  "阿曼",
        "companyName":  "Bahwan Engineering Company LLC (BEC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOiDVM"
    },
    {
        "country":  "阿曼",
        "companyName":  "Galfar Engineering \u0026 Contracting SAOG",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOG1mt"
    },
    {
        "country":  "阿曼",
        "companyName":  "Zawawi Powertech Engineering LLC (ZPTE)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOrMyK"
    },
    {
        "country":  "阿曼",
        "companyName":  "United Engineering Projects Company L.L.C (UEP)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcORSFF"
    },
    {
        "country":  "阿曼",
        "companyName":  "Gulf Energy Savings \u0026 Service Company LLC (Gulf ESSCO)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOsSD9"
    },
    {
        "country":  "阿曼",
        "companyName":  "Larsen \u0026 Toubro (Oman) LLC",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcO4gXa"
    },
    {
        "country":  "阿曼",
        "companyName":  "EEMAD",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcOOJFM"
    },
    {
        "country":  "阿曼",
        "companyName":  "Oman Engineering \u0026 Contracting LLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcO5pbx"
    },
    {
        "country":  "阿曼",
        "companyName":  "Al Hassan Electricals Company LLC (Al Hassan LLC)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOuzUI"
    },
    {
        "country":  "阿曼",
        "companyName":  "Technical Supplies International Company LLC (TECS)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcO4Mqf"
    },
    {
        "country":  "阿曼",
        "companyName":  "Al Taqwa United Enterprises LLC",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnicJcOUFCJ"
    },
    {
        "country":  "阿曼",
        "companyName":  "Federal Transformers and Switchgears LLC (FTS)",
        "eqType":  "主变、配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnicJcOfdCT"
    },
    {
        "country":  "阿曼",
        "companyName":  "Voltamp Transformers Oman SAOC",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnicJcOVN5g"
    },
    {
        "country":  "阿曼",
        "companyName":  "Al Jizzi Transformers \u0026 Switchgears SAOC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnicJcORImV"
    },
    {
        "country":  "阿曼",
        "companyName":  "International Electrical Industries Company LLC (INTELEC)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnicJcODhGa"
    },
    {
        "country":  "阿曼",
        "companyName":  "Al Kiyumi Electric \u0026 Trading Co. LLC",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnicJcOWgKL"
    },
    {
        "country":  "巴西",
        "companyName":  "Elecnor do Brasil Ltda",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHKrr9"
    },
    {
        "country":  "巴西",
        "companyName":  "Engetecnica Engenharia e Construção",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wH1qBA"
    },
    {
        "country":  "巴西",
        "companyName":  "Tabocas Participações Empreendimentos S/A",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHXgnr"
    },
    {
        "country":  "巴西",
        "companyName":  "CET Brazil Transmissão de Energia LTDA",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wH9cZA"
    },
    {
        "country":  "巴西",
        "companyName":  "Gtel Grupo Tecnico De Eletromecânica S.A",
        "eqType":  "成套设备、新能源箱变、配变",
        "website":  "",
        "recordId":  "recvnig2wHzjMX"
    },
    {
        "country":  "巴西",
        "companyName":  "Quantum Engenharia",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wHQde4"
    },
    {
        "country":  "巴西",
        "companyName":  "Pacto EPC (Pacto Energia)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH2fPE"
    },
    {
        "country":  "巴西",
        "companyName":  "EPM - Empresa Paranaense de Montagens",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnig2wH1Ngm"
    },
    {
        "country":  "巴西",
        "companyName":  "Meca Elétrica (Material Elétrico, Controles e Automação)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHdhxW"
    },
    {
        "country":  "巴西",
        "companyName":  "A.Cabine Materiais Elétricos LTDA.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHTWMG"
    },
    {
        "country":  "巴西",
        "companyName":  "Importadora Elétrica Brasília (IEB)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHsl3T"
    },
    {
        "country":  "巴西",
        "companyName":  "Bras Distribuidora Elétrica, Hidráulica e Incêndio",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH7H2C"
    },
    {
        "country":  "巴西",
        "companyName":  "Adeel Materiais Elétricos",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHveUC"
    },
    {
        "country":  "巴西",
        "companyName":  "KvLux Materiais Elétricos Média e Alta Tensão",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHljSB"
    },
    {
        "country":  "巴西",
        "companyName":  "Eletrosul Distribuidora Ltda",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHg3xB"
    },
    {
        "country":  "巴西",
        "companyName":  "VGS Energia (VGS Comércio de Materiais Elétricos Ltda)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wH29Cj"
    },
    {
        "country":  "墨西哥",
        "companyName":  "EDEMTEC, S.A. de C.V.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHeJXE"
    },
    {
        "country":  "墨西哥",
        "companyName":  "HHGM (Hernández González Montajes y Mantenimiento)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wHPJfX"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Elecnor México, S.A. de C.V.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH82dJ"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Techint Ingeniería y Construcción (Techint México)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHQUHL"
    },
    {
        "country":  "墨西哥",
        "companyName":  "SEPSA – Sistemas Eléctricos de Potencia, S.A. de C.V.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHa2H3"
    },
    {
        "country":  "墨西哥",
        "companyName":  "SEIEC, S.A. de C.V.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHozZI"
    },
    {
        "country":  "墨西哥",
        "companyName":  "IMPS SA de CV",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHb6YQ"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Zettra Tech Development S.A. de C.V.",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnig2wH3NCa"
    },
    {
        "country":  "墨西哥",
        "companyName":  "RTE DE MEXICO S.A. DE C.V.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH6q6S"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Tovar Electroequipos S.A. de C.V.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wH2xio"
    },
    {
        "country":  "墨西哥",
        "companyName":  "SAEQRO S.A. de C.V.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHSzxX"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Relsamex Electric",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH5SsJ"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Grupo TEI México",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHrGtl"
    },
    {
        "country":  "墨西哥",
        "companyName":  "LUMI Material Eléctrico (Lumicolor Equipo Eléctrico Industrial)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHpubF"
    },
    {
        "country":  "墨西哥",
        "companyName":  "Transformadores y Control S.A. de C.V. (TYCSA)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHQune"
    },
    {
        "country":  "墨西哥",
        "companyName":  "TECKSA Transformadores",
        "eqType":  "配变、主变",
        "website":  "",
        "recordId":  "recvnig2wHTjmS"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "J.E. Jaimes Ingenieros S.A.S.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHDtAS"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Energía Integral Andina S.A. (EIASA)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHQDzZ"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "EDEMCO S.A.S.",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHWJ5s"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "COPOWER LTDA",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnig2wH4z48"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "GERS S.A.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHE3sy"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "INELCO S.A.S.",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnig2wHarCY"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "SAINGE SAS",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHatrE"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "PROING S.A. (Proyectos de Ingeniería S.A.)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH63pR"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "EPC Ingeniería S.A.S.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHTBtR"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Sonepar Colombia",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnig2wHjn4c"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Dielco S.A.S.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHymto"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Cameleco SAS",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHGCBo"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "JD Eléctricos",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHBCSY"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Transformadores y Estabilizadores J. Pedraza y Cía. Ltda.",
        "eqType":  "主变、配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHqkOK"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Amar Colombia SAS",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHGAhh"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "Vialed Import de Colombia SAS",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHut8P"
    },
    {
        "country":  "哥伦比亚",
        "companyName":  "EIMPSA - Eléctricos Importados S.A.S.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHMqFM"
    },
    {
        "country":  "智利",
        "companyName":  "Sigdo Koppers Ingeniería y Construcción S.A. (SKIC)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHOkSY"
    },
    {
        "country":  "智利",
        "companyName":  "Elecnor Chile S.A.",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wHkTRQ"
    },
    {
        "country":  "智利",
        "companyName":  "Equans Chile S.A.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHKeBV"
    },
    {
        "country":  "智利",
        "companyName":  "Esinel Ingenieros",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHMWmc"
    },
    {
        "country":  "智利",
        "companyName":  "INEL – Ingeniería Eléctrica",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHXh4a"
    },
    {
        "country":  "智利",
        "companyName":  "Abengoa Chile S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHuU8p"
    },
    {
        "country":  "智利",
        "companyName":  "Sacyr Industrial Chile SpA",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvnig2wHtiEG"
    },
    {
        "country":  "智利",
        "companyName":  "PowerChina Ltd. Agencia en Chile",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvnig2wHME0Y"
    },
    {
        "country":  "智利",
        "companyName":  "Sonepar Chile S.A.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHz7a8"
    },
    {
        "country":  "智利",
        "companyName":  "EECOL Electric (EECOL Industrial Electric Sudamerica Ltda.)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHHwFb"
    },
    {
        "country":  "智利",
        "companyName":  "RHONA S.A.",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wH94ru"
    },
    {
        "country":  "智利",
        "companyName":  "Importadora y Distribuidora TASCO CHILE LTDA.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHzDsN"
    },
    {
        "country":  "智利",
        "companyName":  "NDU Ingeniería",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHlnhw"
    },
    {
        "country":  "智利",
        "companyName":  "NDU TradeChile Limitada (Importadora Trade Chile)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnig2wHGzar"
    },
    {
        "country":  "智利",
        "companyName":  "Transformadores CH S.A. (Transformadores 2015)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHC28h"
    },
    {
        "country":  "智利",
        "companyName":  "Transformadores TUSAN S.A.",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHrMRC"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Abengoa Perú S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHvhvJ"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Elecnor Perú S.A.C.",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnig2wHvCNY"
    },
    {
        "country":  "秘鲁",
        "companyName":  "EPC Ingeniería en Proyectos SAC",
        "eqType":  "新能源箱变、配变",
        "website":  "",
        "recordId":  "recvnig2wHhVKZ"
    },
    {
        "country":  "秘鲁",
        "companyName":  "INGELMEC S.A. (Ingenieros Electromecanicos S.A.)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH1L9b"
    },
    {
        "country":  "秘鲁",
        "companyName":  "GESELEC S.A.C. (Gestión y Ejecución Sistemas Electromecánicos)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHhCIC"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Promcoser S.R.L.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHhELT"
    },
    {
        "country":  "秘鲁",
        "companyName":  "JASATEC Perú S.A.C.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHwNsh"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Wesler S.A.C.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHKHyu"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Sonepar Perú",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnig2wHpmO2"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Promelsa (Promotores Eléctricos S.A.)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHr72E"
    },
    {
        "country":  "秘鲁",
        "companyName":  "AUDAX S.A.",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvnig2wHu4eT"
    },
    {
        "country":  "秘鲁",
        "companyName":  "DELCROSA S.A.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHy8iJ"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Compañía Electro Andina S.A.C. (CEA)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wH1dWV"
    },
    {
        "country":  "秘鲁",
        "companyName":  "CDA Ingenieros Perú",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvnig2wH7bbC"
    },
    {
        "country":  "秘鲁",
        "companyName":  "RHONA PERÚ S.A.C.",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHWSWv"
    },
    {
        "country":  "秘鲁",
        "companyName":  "Trianon Energo S.A.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnig2wHDquJ"
    },
    {
        "country":  "土耳其",
        "companyName":  "Girişim Elektrik Sanayi Taahhüt ve Tic. A.Ş.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzMTd6"
    },
    {
        "country":  "土耳其",
        "companyName":  "EMTA Enerji (EMTA Electric Engineering Construction Contracting and Trade Inc.)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzVu0o"
    },
    {
        "country":  "土耳其",
        "companyName":  "YEO Teknoloji Enerji ve Endüstri A.Ş.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzUbXX"
    },
    {
        "country":  "土耳其",
        "companyName":  "GAMA Güç Sistemleri Mühendislik ve Taahhüt A.Ş.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzVs1w"
    },
    {
        "country":  "土耳其",
        "companyName":  "Kontrolmatik Technologies",
        "eqType":  "成套设备、新能源箱变、主变",
        "website":  "",
        "recordId":  "recvnigYEzOO7J"
    },
    {
        "country":  "土耳其",
        "companyName":  "GES Genel Elektrik Sistemleri Yapım ve Mühendislik A.Ş.",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzACpz"
    },
    {
        "country":  "土耳其",
        "companyName":  "Etisan Enerji A.Ş.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEz0v7l"
    },
    {
        "country":  "土耳其",
        "companyName":  "ENKA İnşaat ve Sanayi A.Ş.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzy9Hv"
    },
    {
        "country":  "土耳其",
        "companyName":  "Tümpa Elektrik Malzemeleri Ticaret Ve Pazarlama A.Ş.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzO0pz"
    },
    {
        "country":  "土耳其",
        "companyName":  "ACP International Trade – ACP Danışmanlık ve Ticaret Ltd. Şti.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzLb1p"
    },
    {
        "country":  "土耳其",
        "companyName":  "Martech Global Elektrik Enerji Danışmanlık Ltd. Şti. (Martech Trafo)",
        "eqType":  "配变、主变、新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEz2e8H"
    },
    {
        "country":  "土耳其",
        "companyName":  "Koçsan Trafo San. Tic. Ltd. Şti.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEzeN6T"
    },
    {
        "country":  "土耳其",
        "companyName":  "Surtaş Elektrik Cihazları San. ve Tic. A.Ş. (Surtaş Trafo)",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvnigYEzpsJM"
    },
    {
        "country":  "土耳其",
        "companyName":  "KTC ENERJİ ELEKTRİK DIŞ TİC. A.Ş.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEztBep"
    },
    {
        "country":  "土耳其",
        "companyName":  "Eletra Elektrik Ltd. Şti.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzKWkI"
    },
    {
        "country":  "土耳其",
        "companyName":  "Wise Enerji San. ve Tic. Ltd. Şti.",
        "eqType":  "配变、主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzZdZe"
    },
    {
        "country":  "波兰",
        "companyName":  "ELQ S.A.",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzEOuS"
    },
    {
        "country":  "波兰",
        "companyName":  "Energoaparatura S.A.",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzOhtj"
    },
    {
        "country":  "波兰",
        "companyName":  "ENPROM Sp. z o.o.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzXDtG"
    },
    {
        "country":  "波兰",
        "companyName":  "Polimex Energetyka Sp. z o.o.",
        "eqType":  "主变、其他",
        "website":  "",
        "recordId":  "recvnigYEzly6O"
    },
    {
        "country":  "波兰",
        "companyName":  "Electrum Holding Sp. z o.o.",
        "eqType":  "主变、新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzLrqv"
    },
    {
        "country":  "波兰",
        "companyName":  "Alterga S.A.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEz4PVZ"
    },
    {
        "country":  "波兰",
        "companyName":  "SPIE Energy Poland S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzx6mW"
    },
    {
        "country":  "波兰",
        "companyName":  "ELFEKO S.A.",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzPiHm"
    },
    {
        "country":  "波兰",
        "companyName":  "Alfa Elektro Sp. z o.o. (Sonepar Polska)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzbkok"
    },
    {
        "country":  "波兰",
        "companyName":  "Hurtownie Elektryczne KOPEL Sp. z o.o.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzFr7A"
    },
    {
        "country":  "波兰",
        "companyName":  "IMEFY Polska Sp. z o.o.",
        "eqType":  "配变、新能源箱变、其他",
        "website":  "",
        "recordId":  "recvnigYEz8DMn"
    },
    {
        "country":  "波兰",
        "companyName":  "ELEKTRA Grzegorz Wrona",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzbrQZ"
    },
    {
        "country":  "波兰",
        "companyName":  "ASTAT Sp. z o.o.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzidBG"
    },
    {
        "country":  "波兰",
        "companyName":  "DACPOL Sp. z o.o.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzvUl4"
    },
    {
        "country":  "波兰",
        "companyName":  "LC Sp. z o.o. (LCTEC)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEzIWLk"
    },
    {
        "country":  "波兰",
        "companyName":  "AMPLI S.A.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEz4Pkh"
    },
    {
        "country":  "乌克兰",
        "companyName":  "ELEKTROSVIT",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzVHfy"
    },
    {
        "country":  "乌克兰",
        "companyName":  "EDS Engineering (EDS Group)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEz52p9"
    },
    {
        "country":  "乌克兰",
        "companyName":  "VOLTAGE Group",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzI4mP"
    },
    {
        "country":  "乌克兰",
        "companyName":  "Kyiv Energy Construction Company (KEBK)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzeyR7"
    },
    {
        "country":  "乌克兰",
        "companyName":  "LLC Ukrelektroaparat (UEA)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzDsg1"
    },
    {
        "country":  "乌克兰",
        "companyName":  "Energy Group (LLC)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzeDhp"
    },
    {
        "country":  "乌克兰",
        "companyName":  "SPP Development Ukraine",
        "eqType":  "新能源箱变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzn0kt"
    },
    {
        "country":  "乌克兰",
        "companyName":  "Zaporozhtransformator (ZTR) PJSC",
        "eqType":  "主变、其他",
        "website":  "",
        "recordId":  "recvnigYEzE7Hv"
    },
    {
        "country":  "乌克兰",
        "companyName":  "Zaporizhia Transformer Association (ZTA) — ТОВ \"ВП \"ЗТА\"",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzCZ7E"
    },
    {
        "country":  "乌克兰",
        "companyName":  "LLC EVRO-CONTRAKT (Euro-Contract)",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvnigYEzJIlZ"
    },
    {
        "country":  "乌克兰",
        "companyName":  "LK Energy Group LLC",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnigYEzDxtd"
    },
    {
        "country":  "乌克兰",
        "companyName":  "DEO (Complete Transformer Substations)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzVABz"
    },
    {
        "country":  "乌克兰",
        "companyName":  "GlobeCore",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEzNWT1"
    },
    {
        "country":  "乌克兰",
        "companyName":  "PLUTON Group (LLC Pluton IC)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzkVLx"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Energony JSC (სს ენერგონი)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzad6E"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Sakhhydroenergomsheni JSC (SAKHYDRO)",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnigYEz19uA"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Step Energy",
        "eqType":  "新能源箱变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzwsbP"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "THE OHM ENERGY",
        "eqType":  "新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzcHA8"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "EcoVille Georgia",
        "eqType":  "新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzNsYA"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "ENERGO-PRO Georgia JSC",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvnigYEzXuQW"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Çalık Enerji",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzOIPL"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "LLC Georgia SGEM (Georgia Spetsgidroenergomontazh)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzPIhE"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "ITG LLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzCPkL"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Electro Service (Electroservice.ge)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzelAO"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Tamira LLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzaQ6K"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "ICE Engineering Group Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzam4k"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Montage Georgia LLC",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnigYEzh6o8"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "ENSOL",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzGppJ"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "Bastion LTD",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzQhh8"
    },
    {
        "country":  "格鲁吉亚",
        "companyName":  "EA Georgia LLC",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEz4bo2"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "BCC Group",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEz0nMq"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "Encotec CJSC",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzIt5b"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "AZCO Engineering-Procurement \u0026 Construction Co",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzpeuC"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "AZFEN MMC",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzJWy5"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "ISS Electrical \u0026 Automation",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnigYEzjFPS"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "Bakelektro OJSC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzAzIO"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "ATEF Group of Companies",
        "eqType":  "主变、配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzIoaP"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "MECC Group",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnigYEzQ32c"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "INTERKABEL LLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEzaHPm"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "AzTransformer MMC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnigYEz5Og9"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "Nobel Electric LLC (Nobel ELEKTRİK MMC)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEzRVq3"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "Usta Electric MMC (UstaElektrik)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnigYEzW0pC"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "MST LLC",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnigYEz2vjm"
    },
    {
        "country":  "阿塞拜疆",
        "companyName":  "GBS MMC (General Board Systems)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnigYEzWDzs"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Çalık Enerji Sanayi ve Ticaret A.Ş.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxdUn2"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Sumitomo Corporation",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxX2lk"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Rönesans Endüstri Tesisleri İnşaat Sanayi ve Ticaret A.Ş.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ix0HjW"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "EMTA Group (Emta Energy)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxHtEF"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "4A Elektrik Elektronik Teknoloji San. A.Ş.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6IxIzhw"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Masdar (Abu Dhabi Future Energy Company)",
        "eqType":  "新能源箱变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxJjAI"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Adatech Mühendislik",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnik6Ixmqzi"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Türkmen Ýyldyzy (IE)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxFDZh"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Daluw",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6IxX4AR"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "IE Türkmen Ýyldyzy (Turkmen Yldyzy Individual Enterprise)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxpxLc"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Aýdyň Gijeler H.J.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnik6IxGLIc"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Eyyam Group",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnik6Ixc9PE"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "GP Nebitmash (State Enterprise Nebitmash)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnik6IxlG15"
    },
    {
        "country":  "土库曼斯坦",
        "companyName":  "Energoupjunchilik Enterprise of Turkmenenergo State Power Corporation",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnik6IxOEVQ"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОсОО «Электросила» (Electrosila)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxRkp8"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОАО «Кыргызэнергострой»",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxeV2T"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "Строительная компания «ПРОМА Строй»",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnik6Ix9Lxd"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОсОО «Кыргызский Трансформаторный Завод» (КТЗ)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxzzDP"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "TBEA Co., Ltd. (特变电工股份有限公司)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnik6IxnmAN"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "Mitaş Enerji (MITAS Energy \u0026 Metal Construction)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ix6Wmc"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОсОО «МонтажЭлектроСервис»",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ix0eQB"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "GSA Group (GSA Energy LLP / GSA Construction LLP)",
        "eqType":  "主变、新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxoHd7"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОАО «ОРЕМИ» (OREMI — Электрический Торговый Дом)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ix3bx2"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОАО «Завод Айнур» (AINUR)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnik6Ix1FN6"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ОсОО Зарде (Zarde)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnik6IxTZtr"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ТЕХНОПРОМ Кыргызстан",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6IxACjn"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "Магазин 220Volt.kg",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnik6IxXMBv"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "Galax Limited (官方代表 R.I.D. GmbH)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6IxVfqp"
    },
    {
        "country":  "吉尔吉斯斯坦",
        "companyName":  "ATAR ENERGY ООО (официальный дистрибьютор IEK)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6Ixkr0P"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "ЗАО «ТАДЭС» (CJSC TADES)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxLMtw"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "ОАО «ТГЭМ» (OJSC Tojikgidroelectromontaj / TGEM)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxySy4"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "OJSC Shabaqahoi Intiqoli Barq (SIB) — 塔吉克斯坦国家输电网运营商",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxRRH4"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "OJSC Shabakahoi Taksimoti Bark (ОАО «Шабакахои таксимоти барк»)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxIhhD"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Ayon Energy OJSC",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnik6IxApS0"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "OJSHC Barqi Tojik (Barki Tojik) — National Integrated Power Utility",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxBNlB"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Project Management Group for Energy Facilities Construction under the President of the Republic of Tajikistan",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ixg7y6"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "TajikTransGaz OJSC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxbcQc"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "ООО «Электротехническая компания Таджикистан Лу Мин» (TLM)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxADh1"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "ОАО «Трансформатор»",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6Ix9iUp"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Рушди Энергетика, ООО",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvnik6IxgBCm"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Parvin Energy LLC (представитель Alageum Electric в Таджикистане)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxbFwc"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "IMOD（предприятие ООО «Тоҷикгидроэлектромонтаж»）",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnik6IxjY10"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Unitech.tj",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxmYYq"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "НУРИ АСР, КҶ",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnik6IxgcIq"
    },
    {
        "country":  "塔吉克斯坦",
        "companyName":  "Schneider Electric Tajikistan",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnik6IxFXL5"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Acon Electricals Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYutDV0"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "HPV Electrical Company Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu8Npt"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Electricool Tanzania Limited",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnilDYuQRRw"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Kibogate Tanzania Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuJ0cE"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Volex Electrical Engineering Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu28Lg"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "DB Shapriya \u0026 Co. Ltd.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu8cuH"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "NM Tropical Power (T) Ltd (Tropical International Group Inc)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYudpUm"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Shyama Power India Limited",
        "eqType":  "成套设备、主变",
        "website":  "",
        "recordId":  "recvnilDYuiZdG"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Africab Tanzania",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnilDYusmB5"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Amplifi Electrics Limited",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYumwbP"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "JS ElectroMec Ltd",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYunJPv"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Belfort Tanzania Limited",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuiZoe"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "NM Tropical Power (T) Ltd",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu7mW9"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Signal Power \u0026 Energy (T) Ltd",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYudx2o"
    },
    {
        "country":  "坦桑尼亚",
        "companyName":  "Cash Sale Stores Limited (Tronic)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnilDYujLVQ"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Sigma Electric PLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuB2wc"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Electrical Engineering Systems PLC (EES)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYujcco"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "NAHM Engineering",
        "eqType":  "成套设备、主变、配变",
        "website":  "",
        "recordId":  "recvnilDYuPfdZ"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Addis Transformer \u0026 Switchgears PLC",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuLa6D"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Abay Transformers PLC",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvnilDYujFnq"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Fortune Engineering PLC",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnilDYu3VHz"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Sigma Engineering PLC",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuZZV3"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Alphapower Electrical Technology PLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuFXkH"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "MKAK Trading PLC",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuwlZJ"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Bridgetech PLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu0NpK"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "Electric World PLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuB1SX"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "B AND S ENGINEERING PLC (Base PLC)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuGVcQ"
    },
    {
        "country":  "埃塞俄比亚",
        "companyName":  "General Power PLC",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYud7rH"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "MELTEC Africa Group",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnilDYuEVe5"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "SORIA SARL (Société de Réalisations Industrielles en Afrique)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu6ltD"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "LSE – Les Spécialistes de l\u0027Energie",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuRS0w"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "ETM – Entreprise des Travaux Modernes",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuF0l2"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "SEGC SARL – Sénégalaise d\u0027Électricité et de Génie Civil",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYulMmJ"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "S2E – Sahel Energies Equipements",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYusgmR"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "AZURTECH",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuZMGY"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Eiffage Énergie Systèmes Sénégal",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYudRNd"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "3MD Energy SA",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuyaeR"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Elie Choueri SARL",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYutQJj"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Bernabé Sénégal",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnilDYufUyW"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Electromatic Senegal",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuYYn7"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Matelec SARL",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnilDYuaqWM"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Gedimex Sénégal",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnilDYugh11"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "ABB TECHNOLOGIES SA",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuLRsu"
    },
    {
        "country":  "塞内加尔",
        "companyName":  "Centrale d\u0027Achat Momath Cissé (CAMC Sénégal)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuyG2F"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Elecnor Cameroun (Elecnor Group)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYugkfL"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Actemium Cameroun / Omexom Cameroun (Cegelec SA – VINCI Energies)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuc3xe"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Transrail Lighting Limited",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuRzdN"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "MBH Power Group (MBH Power Ltd)",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvnilDYu636i"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "ENELCAM (Entreprise Electrique au Cameroun)",
        "eqType":  "配变、主变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu5OK1"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Metch-Elec SARL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuwkXb"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Electra Technologie",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYugQPP"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "HENTGES SARL",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuHk0Z"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "CODIREL CAMEROUN",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuJV5k"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "CMI CAMEROUN SARL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu3Wt9"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "MAGELEC CAM",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYuN2vK"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "SOREPCO SA Import-Export (Groupe Sorepco)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnilDYu2pCa"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Everwell Cameroon Cables and Engineering SA",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnilDYuwqih"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "Global Engineering Systems (GES)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnilDYugNem"
    },
    {
        "country":  "喀麦隆",
        "companyName":  "MGS Menti Global Service Sarl",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuCDKZ"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Electrical Maintenance Lusaka Ltd (EML / EIS)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuFl2d"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Amizo Power Engineers Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuJXIz"
    },
    {
        "country":  "赞比亚",
        "companyName":  "B.E.S (Europe) Zambia Limited",
        "eqType":  "成套设备、配变、主变、其他",
        "website":  "",
        "recordId":  "recvnilDYujt6E"
    },
    {
        "country":  "赞比亚",
        "companyName":  "ERTEC Limited (Zambia)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYubi5P"
    },
    {
        "country":  "赞比亚",
        "companyName":  "ELsewedy Electric Zambia Ltd (EEZL)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYue0bT"
    },
    {
        "country":  "赞比亚",
        "companyName":  "PowerChina International Group Ltd. (Zambia)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuEups"
    },
    {
        "country":  "赞比亚",
        "companyName":  "MBHE Zambia Limited",
        "eqType":  "新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuB7Z4"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Afrizam Electrical Equipment Limited",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYu1jnr"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Metal Fabricators of Zambia Plc (ZAMEFA)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnilDYuCMMx"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Simba Electrical Ltd (Africab Group)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYubMKI"
    },
    {
        "country":  "赞比亚",
        "companyName":  "Giant Distributing Agents Electrical Wholesaler",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuyCfA"
    },
    {
        "country":  "赞比亚",
        "companyName":  "LTS Group (Lusaka Telecom Solutions)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnilDYuFbZs"
    },
    {
        "country":  "阿根廷",
        "companyName":  "SACDE (Sociedad Argentina de Construcción y Desarrollo Estratégico S.A.)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwXQPD"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Techint Ingeniería y Construcción (Techint E\u0026C)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwgHIo"
    },
    {
        "country":  "阿根廷",
        "companyName":  "PROA S.A. (Proyectos y Obras Americanas)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw7G7S"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Ingenia S.A.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw8S8N"
    },
    {
        "country":  "阿根廷",
        "companyName":  "INGESA – Ingeniería Eléctrica S.A.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwvvUf"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Sirabonian",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvninCcwPcao"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Eleprint S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwyLtm"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Tecna Estudios y Proyectos de Ingeniería S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwFQGe"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Transformadores Miron (Electromecánica Brenta SA)",
        "eqType":  "配变、主变、新能源箱变",
        "website":  "",
        "recordId":  "recvninCcwg9vz"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Faraday SA",
        "eqType":  "主变",
        "website":  "",
        "recordId":  "recvninCcwF8iM"
    },
    {
        "country":  "阿根廷",
        "companyName":  "MECOM Transformadores (ANIF S.A.)",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvninCcwpPOX"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Vasile \u0026 Cía. S.A.C.I.",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvninCcw294w"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Artrans SA",
        "eqType":  "主变、配变、新能源箱变、其他",
        "website":  "",
        "recordId":  "recvninCcwezF3"
    },
    {
        "country":  "阿根廷",
        "companyName":  "TRAFOMEN S.A.",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvninCcwJbnw"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Trafoper – Transformadores Pergamino SRL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwE5Av"
    },
    {
        "country":  "阿根廷",
        "companyName":  "Fohama",
        "eqType":  "配变、主变、其他",
        "website":  "",
        "recordId":  "recvninCcwJBHH"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Elecdor S.A. (Elecnor Ecuador)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwSIc6"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "TecniEléctrica Ingeniería",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwP3mE"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "CEYM Compañía Eléctrica y Mecánica S.A.",
        "eqType":  "成套设备、主变、其他",
        "website":  "",
        "recordId":  "recvninCcwKMFi"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "SANTOS CMI S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwg7Uk"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Tecnología Total Tectotal Cía. Ltda.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwrTpj"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Grupo Mayent S.A.",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvninCcwOTlo"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "i2E Ingenieros Eléctricos Electrónicos",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw9YiX"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Silvatech S.A.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwZSkP"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Importadora OTECE",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcw7yNX"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "ESEMEC S.A.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwon4o"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "INSELEC – Industria de Sistemas Eléctricos Cía. Ltda.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvninCcwht1v"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "ECUATRAN S.A.",
        "eqType":  "配变、主变、新能源箱变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwMGU2"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "INATRA – Industria Andina de Transformadores S.A.",
        "eqType":  "配变、主变",
        "website":  "",
        "recordId":  "recvninCcwpWAv"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Eléctrica HAMT Cía. Ltda.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwZijn"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Eléctrico Robalino",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwStsu"
    },
    {
        "country":  "厄瓜多尔",
        "companyName":  "Compañía Anónima Moretran",
        "eqType":  "配变、主变",
        "website":  "",
        "recordId":  "recvninCcw0Npm"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "INGELEC S.A.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwxXPy"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "SERING S.R.L.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwlxak"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Speed Electroservice S.R.L.",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvninCcwiK4x"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "ARTAX Ingeniería Eléctrica y Construcciones S.R.L.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwIfw8"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Amper S.R.L. (AmperXGroup)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw9i13"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "SEREBO Servicio Eléctrico Bolivia S.R.L.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwMtl8"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Tritec S.R.L.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwSlqY"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Ingener S.A. (Sucursal Bolivia)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw47fU"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Bolivian Electric",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwzQRk"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Electric Copper SRL",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcw5QS2"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "GAZMAZBOL SRL - GMZBOL",
        "eqType":  "主变、配变",
        "website":  "",
        "recordId":  "recvninCcwzHWj"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Transformatec (Transformadores Santa Cruz)",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvninCcwYb2X"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Electrored Bolivia SRL",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvninCcwbLCd"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Emelec SRL",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvninCcwiA9p"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "INDEMEC SRL",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvninCcwBMXr"
    },
    {
        "country":  "玻利维亚",
        "companyName":  "Electromecánica KVA",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvninCcwdTGb"
    },
    {
        "country":  "巴拿马",
        "companyName":  "CELMEC (Compañía Eléctrica y Mecánica, S.A.)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwrfXv"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Grupo Patiño, S.A.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw9HKy"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Constructora Rogers, S.A. (Conrosa)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwptRD"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Grupo Cejidsa",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwZeyr"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Panalift S.A.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwAES5"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Grupo Elecnor",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwNvvo"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Magnetron Panamá (TRANSFORMADORES MAGNETRON PANAMA S.A.)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw4vn9"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Energy Control \u0026 Supply, Inc.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcw8sCO"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Transformadores Prodelca S.A.",
        "eqType":  "配变",
        "website":  "",
        "recordId":  "recvninCcw5OtB"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Transformer Industries, Inc.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwuFrE"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Eléctricos y Logística del Centro S.A. (Elogit)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvninCcwOqba"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Servicios Eléctricos, S.A. (Selectric)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvninCcwjPM3"
    },
    {
        "country":  "巴拿马",
        "companyName":  "ConteC (Consultores Electrotécnicos S.A.)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvninCcwMdNF"
    },
    {
        "country":  "巴拿马",
        "companyName":  "Panama Electric Supply (PESSA)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvninCcwTGws"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Doha Cables (El Sewedy Cables Qatar)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUsEoT"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Qatar Power Construction W.L.L. (QPC)",
        "eqType":  "配变、成套设备、主变",
        "website":  "",
        "recordId":  "recvnirsSUqlO4"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Galfar Al Misnad Engineering \u0026 Contracting W.L.L.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSU43xX"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Qatar Engineering \u0026 Construction Company W.L.L. (QCON)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSU1Pwn"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Electro-Mechanical Co. W.L.L. Qatar (QEMC)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUwX2T"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Voltage Engineering Limited (VEL)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSU3Psi"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Samsung C\u0026T Corporation (Engineering \u0026 Construction Group) Qatar Branch",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSURQE6"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Larsen \u0026 Toubro Qatar L.L.C.",
        "eqType":  "主变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUIdRa"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Jaidah Electrical",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUslYc"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Electro Trade Co. W.L.L.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUna1S"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Al Hamad Trading \u0026 Contracting Est W.L.L",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUguk8"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Petrotec Qatar",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUcT4J"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Telegence Trading \u0026 Contracting W.L.L",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnirsSUJrRw"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Electron Qatar",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSULB2Z"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Raptors Trading \u0026 Contracting",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSUteHb"
    },
    {
        "country":  "卡塔尔",
        "companyName":  "Popular Electricals \u0026 Trading Company W.L.L",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSU31jk"
    },
    {
        "country":  "科威特",
        "companyName":  "Alghanim International General Trading \u0026 Contracting Co. WLL",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUZX9D"
    },
    {
        "country":  "科威特",
        "companyName":  "Kharafi National KSC",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUEEJy"
    },
    {
        "country":  "科威特",
        "companyName":  "National Contracting Company W.L.L. (NCC / Rezayat Group)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUeIKs"
    },
    {
        "country":  "科威特",
        "companyName":  "Al-Rashed Holdings – Power Services Division",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUTyqW"
    },
    {
        "country":  "科威特",
        "companyName":  "Energy Solutions Company Kuwait",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUqCer"
    },
    {
        "country":  "科威特",
        "companyName":  "Al Kulaib International Trading \u0026 Contracting Co. W.L.L.",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUZ0Oh"
    },
    {
        "country":  "科威特",
        "companyName":  "Electrical Projects Company (EPC Kuwait)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnirsSUETOY"
    },
    {
        "country":  "科威特",
        "companyName":  "Kuwait Electromechanical Company General Trading \u0026 Contracting",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUWgyo"
    },
    {
        "country":  "科威特",
        "companyName":  "Kuwait Technology Co. General Trading \u0026 Contracting",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUPfAU"
    },
    {
        "country":  "科威特",
        "companyName":  "Industrial Electrical Projects Co. (IEPC)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnirsSUnfPV"
    },
    {
        "country":  "科威特",
        "companyName":  "Ahleia Electrical Co. W.L.L.",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUC87F"
    },
    {
        "country":  "科威特",
        "companyName":  "AL-Ahleia Switchgear Co. K.S.C.C",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUbxFv"
    },
    {
        "country":  "科威特",
        "companyName":  "Al Nisf Electrical Company W.L.L",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUwGvU"
    },
    {
        "country":  "科威特",
        "companyName":  "Gulf Cables \u0026 Electrical Industries Group Co. K.S.C.P",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSUSQOW"
    },
    {
        "country":  "科威特",
        "companyName":  "Kuwait Electrical Wiring Accessories Co. W.L.L (KEC)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSU2KCe"
    },
    {
        "country":  "科威特",
        "companyName":  "APeCO – Al Ammar \u0026 Partners Electrical Company",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUzeHv"
    },
    {
        "country":  "科威特",
        "companyName":  "Toshiba Power Systems (Kuwait) Co. W.L.L.",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUPev8"
    },
    {
        "country":  "科威特",
        "companyName":  "Rezayat Trading Company W.L.L",
        "eqType":  "成套设备、配变、主变",
        "website":  "",
        "recordId":  "recvnirsSUmgiI"
    },
    {
        "country":  "巴林",
        "companyName":  "Abdulrahman Ali Al Saad Power Projects Co. W.L.L (APP)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSU7Gd9"
    },
    {
        "country":  "巴林",
        "companyName":  "Omexom Bahrain (VINCI Energies)",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnirsSU90Ec"
    },
    {
        "country":  "巴林",
        "companyName":  "Nass Electrical (Nass Corporation)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUZoHm"
    },
    {
        "country":  "巴林",
        "companyName":  "Modern Mechanical Electrical \u0026 Transport Co. W.L.L (MMETC)",
        "eqType":  "配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnirsSU65aT"
    },
    {
        "country":  "巴林",
        "companyName":  "Behzad Electrical And Construction (BEC)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUl5Nd"
    },
    {
        "country":  "巴林",
        "companyName":  "Al Kooheji Electrical Contractors \u0026 Construction W.L.L (KECC)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUHSMT"
    },
    {
        "country":  "巴林",
        "companyName":  "Esmaely Lenzohm Electrical Co. W.L.L",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUEa9l"
    },
    {
        "country":  "巴林",
        "companyName":  "Al Shomoos Electro-Mechanical Contracting",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUnog0"
    },
    {
        "country":  "巴林",
        "companyName":  "UNEECO (Universal Electro-Engineering Co.)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUt2Sw"
    },
    {
        "country":  "巴林",
        "companyName":  "Amad Baeed Electrical W.L.L.",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUI8Bg"
    },
    {
        "country":  "巴林",
        "companyName":  "Bahrain Switchgear \u0026 Lighting Industries (BSLI)",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnirsSUInoh"
    },
    {
        "country":  "巴林",
        "companyName":  "Interstar Electricals \u0026 Equipments WLL",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUYSBS"
    },
    {
        "country":  "巴林",
        "companyName":  "Al Qayam Electrical Equipments W.L.L.",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUcGF9"
    },
    {
        "country":  "巴林",
        "companyName":  "Gims Tech Power Trading Company WLL",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUzMgt"
    },
    {
        "country":  "巴林",
        "companyName":  "Powertech International W.L.L.",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSUuZhf"
    },
    {
        "country":  "巴林",
        "companyName":  "Voltamp Switchgear Co. W.L.L.",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnirsSUEK4p"
    },
    {
        "country":  "利比亚",
        "companyName":  "شركة الإنشاءات الكهربائية (Electrical Construction Company – ECCO)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUnO8z"
    },
    {
        "country":  "利比亚",
        "companyName":  "الشركة العامة للأعمال الكهربائية القابضة (PEWCO – Holding Public Electrical Works Company)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUTG99"
    },
    {
        "country":  "利比亚",
        "companyName":  "Global Electricity Services Company (GESCO) – الشركة العالمية لخدمات الكهرباء",
        "eqType":  "主变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnirsSUM1om"
    },
    {
        "country":  "利比亚",
        "companyName":  "شركة النخبة للهندسة والإنشاء العام (Elite Engineering for General Construction – Al-Nokhbah)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUm3XH"
    },
    {
        "country":  "利比亚",
        "companyName":  "أكاكوس ليبيا للخدمات الكهروميكانيكية (Akacus Libya for Electromechanical Services – ALESCO)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUjLv8"
    },
    {
        "country":  "利比亚",
        "companyName":  "Grumeen Engineers And Energy Services Libya (GEESL)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUu0va"
    },
    {
        "country":  "利比亚",
        "companyName":  "AL RAIED GROUP OF COMPANIES (شركة الرائد للطاقة والاتصالات)",
        "eqType":  "主变、配变、成套设备、新能源箱变",
        "website":  "",
        "recordId":  "recvnirsSUG74F"
    },
    {
        "country":  "利比亚",
        "companyName":  "شركة البراق الأول (Al Buraq Al Awal)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSUQYWj"
    },
    {
        "country":  "利比亚",
        "companyName":  "Northfields – For Oil Services LTD",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUxxkb"
    },
    {
        "country":  "利比亚",
        "companyName":  "Al Haroj Electric (الهروج للالكترونيات)",
        "eqType":  "成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSUA14u"
    },
    {
        "country":  "利比亚",
        "companyName":  "Al-Hussein Electrical Industry and Services Company – HEISCO (شركة الحسين للصناعات والخدمات الكهربائية)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUFFbg"
    },
    {
        "country":  "利比亚",
        "companyName":  "Electrical Industrial Company – EICO (الشركة الكهربائية الصناعية)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUocs8"
    },
    {
        "country":  "利比亚",
        "companyName":  "Abnaa Al-Shaery Company for Importing Electrical Materials (شركة أبناء الشاعري لاستيراد المواد الكهربائية والكوابل والأسلاك)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUTEdQ"
    },
    {
        "country":  "利比亚",
        "companyName":  "Al-Mashal Company (شركة المشال للمواد الكهربائية)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUihib"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "KAHRAKIB SPA",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUrhAA"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "AL ELEC SPA (Entreprise d\u0027Électrification d\u0027Algérie)",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSU7F8f"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "BINAMA SARL",
        "eqType":  "主变、配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUIidu"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "ETSOUMAM SARL (Entreprise des Travaux Soumam)",
        "eqType":  "主变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUQMnR"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "EDIEL SPA (Entreprise des Équipements de Transformation et de Distribution Électrique)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUhQnN"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "EGEI (Entreprise Générale d\u0027Électricité Industrielle)",
        "eqType":  "成套设备、配变、其他",
        "website":  "",
        "recordId":  "recvnirsSUSI0R"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "Electro Industries SPA",
        "eqType":  "配变、其他",
        "website":  "",
        "recordId":  "recvnirsSULAD8"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "Groupe Mahmoudi",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUgb7T"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "SARL SODIMFEL (Sodimfel Zerroug \u0026 Cie)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUM6hh"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "SARL Senia Électrique",
        "eqType":  "成套设备、配变",
        "website":  "",
        "recordId":  "recvnirsSUTLCU"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "Electric-DZ (CASA Internationale)",
        "eqType":  "配变、成套设备、其他",
        "website":  "",
        "recordId":  "recvnirsSULvYL"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "ELECTRIC CENTER (ECK)",
        "eqType":  "成套设备",
        "website":  "",
        "recordId":  "recvnirsSUCRft"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "Plastelec Algérie",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUtdlS"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "INDELEC Algérie (SARL)",
        "eqType":  "配变、成套设备",
        "website":  "",
        "recordId":  "recvnirsSUHtnq"
    },
    {
        "country":  "阿尔及利亚",
        "companyName":  "GRGT ELEC (EURL GRGT Électricité)",
        "eqType":  "其他",
        "website":  "",
        "recordId":  "recvnirsSUMyzO"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Transcorp Power Limited",
        "eqType":  "110kV/33kV/11kV",
        "website":  "https://www.transcorppower.com",
        "recordId":  "recvnkMsuig6th"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Mainstream Energy Solutions Ltd",
        "eqType":  "33kV/11kV/0.4kV",
        "website":  "https://www.mainstreamng.com",
        "recordId":  "recvnkMsuiSLf9"
    },
    {
        "country":  "尼日利亚",
        "companyName":  "Mainstream Energy Solutions Limited (MESL)",
        "eqType":  "非变压器相关 - 水电发电企业",
        "website":  "https://mainstream.com.ng/",
        "recordId":  "recvnlbTJn9fst"
    },
    {
        "country":  "Nigeria",
        "companyName":  "Niger Delta Power Holding Company (NDPHC)",
        "eqType":  "Distribution transformers (主/配变) and Power transformers (15MVA, injection substations 2.5-15 MVA)",
        "website":  "https://ndphc.net",
        "recordId":  "recvnlbTJnU901"
    }
]


phase('联系方式 & 设备标签采集')

const results = await pipeline(
  companies,
  (c) => agent(
    `你是外贸线索研究员，任务：为以下公司找到真实联系方式和设备采购标签。
公司名：${c.companyName}
国家：${c.country}
官网：${c.website || '未知，需搜索'}
当前设备类型（参考）：${c.eqType}

【步骤1 - 找联系方式】
搜索：公司名 + country + "contact" / "email" / "procurement" / "WhatsApp"
目标：找到采购负责人、总经理、项目经理的真实联系信息。
返回格式（contactsCard）：每行一个联系人，格式：
姓名 | 职务 | 邮箱 | WhatsApp
多人则多行，无WhatsApp填"-"，无邮箱填"-"。
通用邮箱（info@/contact@）单独一行：通用 | - | info@xxx.com | -
找不到任何联系方式则contactsCard留空。
禁止编造：号码/邮箱必须来自真实页面，不确定就留空。

【步骤2 - 确定设备标签】
规则：
① 普通变压器（主变/配变/箱变）→ 只写电压等级，如"110kV"、"10kV"、"10kV/35kV"
② 特殊产品 → 写产品名：新能源箱变、光伏箱变、储能舱、美变、预制舱
③ 兼有 → 用/分隔，如"110kV/新能源箱变"
④ 无法判断 → "其他"
从官网产品页/项目案例提取电压等级，找不到则根据公司业务类型推断常见等级。

返回JSON，recordId必须是：${c.recordId}`,
    {
      label: c.companyName.substring(0, 40),
      phase: '联系方式 & 设备标签采集',
      schema: CONTACT_SCHEMA,
      agentType: 'Explore',
      model: 'sonnet',
    }
  )
)

const valid = results.filter(Boolean)
log(`完成 ${valid.length}/${companies.length} 家`)
return { results: valid, total: companies.length, success: valid.length }