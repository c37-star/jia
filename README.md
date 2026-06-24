# 海外客户获取工作流

免费抓公开信息，批量产出海外 EPC / 经销商潜在客户清单，落成可导入飞书多维表格的 CSV。

- 设计文档：[docs/specs/2026-06-21-海外客户获取工作流-design.md](docs/specs/2026-06-21-海外客户获取工作流-design.md)
- 实现计划：[docs/plans/2026-06-22-海外客户获取工作流-plan.md](docs/plans/2026-06-22-海外客户获取工作流-plan.md)

---

## 一、怎么用（你只需说一句话）

直接告诉 Claude，例如：

> "找哈萨克斯坦和尼日利亚的变压器经销商和 EPC，各 15 家。"

Claude 会用 Workflow 工具运行本目录的 `workflows/lead-finder.workflow.js`，参数：

```json
{ "countries": ["哈萨克斯坦", "尼日利亚"], "customerTypes": ["EPC", "经销商"], "perCountryPerType": 15 }
```

- `countries`：国家中文名。已内置语言映射的国家（搜索时自动用对应语言）：
  中亚——哈萨克斯坦、乌兹别克斯坦、土库曼斯坦、吉尔吉斯斯坦、塔吉克斯坦（英语+俄语）；
  非洲——尼日利亚、南非、肯尼亚、加纳（英语）、安哥拉（葡+英）、埃及（阿+英）、摩洛哥/科特迪瓦/塞内加尔（法+英）。
  其它国家也能传，默认用英语搜。
- `customerTypes`：`"EPC"` 和/或 `"经销商"`。
- `perCountryPerType`：每个国家每类目标家数。

> 成本提示：单个候选公司全流程（抓取+打分）约 2 万 token。`国家数 × 类型数 × 数量` 越大越贵越慢，建议先小批量验证再放量。

## 二、运行五阶段（自动）

1. 搜索规划：按 `国家 × 客户类型` 拆任务，生成对应语言查询词（国名也本地化，如 Kazakhstan / Казахстан）。
2. 并行发现：多个 `Explore` 代理联网搜索，产出候选公司（名+官网+来源）。
3. 批内去重：按 `域名 || 标准化公司名` 去重。
4. 抓取提取：逐个读官网，提取字段（拿不到留空，不杜撰）。
5. 验证打分：相关性 + **竞品/本地制造商识别**（本地变压器厂=竞品，降级 C）+ A/B/C 评分。

## 三、单次落库流程（Claude 执行）

1. 工作流返回 `{ leads, stats }`。
2. Claude 把返回的 JSON 原样存到 `客户库\runs\leads-YYYYMMDD-HHMM.json`。
3. 运行落库脚本（中文路径作为参数传入，脚本源码本身是纯 ASCII）：

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\Administrator\海外客户获取\scripts\ingest-leads.ps1" `
  -LeadsJson "C:\Users\Administrator\客户库\runs\leads-YYYYMMDD-HHMM.json" `
  -OutDir "C:\Users\Administrator\客户库" `
  -Master "C:\Users\Administrator\客户库\overseas-leads-master.csv"
```

该脚本会：① 把 JSON 转成当日 CSV（正确列顺序 + 自动补 `foundDate`，UTF-8）；② 调 `merge-to-master.ps1` 按去重键并入主表。

4. Claude 把 `stats`（找到几家、含联系方式几家、A/B/C 分布）+ 新增条数反馈给你。

## 四、字段（列顺序）

**核心字段（v1.1 完整版）：**

```
customerType, companyName, country, city, website,
decisionMakerContact, email, emailType, whatsapp,
mainProducts, equipmentVoltageLevel, equipmentTypeGuess,
companySize, foundedYear, marketCoverage, industryStanding,
matchScore(A/B/C), matchReason,
followUpStatus, followUpCount, lastFollowUpDate, followUpHistory,
sourceUrl, notes, foundDate
```

**字段说明：**
| 字段 | 说明 |
|------|------|
| `customerType` | 客户类型（EPC总包商、经销商、电力公司等） |
| `companyName` | 公司名 |
| `country` / `city` | 国家、城市 |
| `website` | 官网 URL |
| **`decisionMakerContact`** | **决策人信息（多人卡片格式）** |
| `email` | 邮箱 |
| `emailType` | 邮箱类型（personal/department/generic） |
| `whatsapp` | WhatsApp 号码 |
| `mainProducts` | 主营产品 |
| **`equipmentVoltageLevel`** | **采购的变压器电压等级（110kV/35kV/10kV 等）** |
| `equipmentTypeGuess` | 设备类型推断（主变/配变/其他） |
| `companySize` | 公司规模 |
| `foundedYear` | 成立年份 |
| `marketCoverage` | 市场覆盖 |
| `industryStanding` | 行业地位 |
| `matchScore` | 评分（A/B/C） |
| `matchReason` | 评分理由 |
| **`followUpStatus`** | **跟进状态（未跟进/已跟进/已回复/进行中/待定/无效/已成交/暂停）** |
| **`followUpCount`** | **跟进次数** |
| **`lastFollowUpDate`** | **最后跟进日期** |
| **`followUpHistory`** | **跟进历史记录（多次跟进的卡片式历史）** |
| `sourceUrl` | 信息来源 URL |
| `notes` | 备注 |
| `foundDate` | 发现日期 |
| `decisionMakerContact` | **【新增 V2】** 决策人信息（多人卡片格式："名字 - 邮箱"，多人换行） |
| `emailType` | **【新增 V2】** 邮箱类型（personal / department / generic / whatsapp） |
| `equipmentVoltageLevel` | **【新增 V2】** 实际采购的变压器电压等级（110kV/35kV/10kV 等） |

> 🟡 推断/低置信字段（成立时间、规模、行业地位、设备类型等）拿不到会留空，并在 `notes` 注明。已去掉免费拿不到的「之前采购进口国/厂家」「精准决策人私邮」（留待 v2）。

## 五、导入飞书多维表格（你来做，一次性）

1. 飞书 → 新建「多维表格」。
2. 表内「导入」→ 上传 `G:\我的云端硬盘\客户库\overseas-leads-master.csv`（UTF-8，飞书可识别中文）。
3. 调整字段类型：

| 字段 | 类型 | 说明 |
|------|------|------|
| `customerType` | 单选 | EPC总包商 / 经销商 / 电力公司 / 其他 |
| `decisionMakerContact` | 长文本 | 决策人卡片（支持换行，保持格式） |
| `email` | 单行文本 | 邮箱地址 |
| `emailType` | 单选 | personal / department / generic |
| `whatsapp` | 单行文本 | WhatsApp 号码 |
| `website` / `sourceUrl` | 网址 | 链接类型 |
| `matchScore` | 单选 | A / B / C |
| `followUpStatus` | 单选 | 未跟进 / 已跟进 / 已回复 / 进行中 / 待定 / 无效 / 已成交 / 暂停 |
| `followUpCount` | 数字 | 整数 |
| `lastFollowUpDate` | 日期 | 日期类型 |
| `followUpHistory` | 长文本 | 跟进历史（支持换行，保持卡片格式） |
| 其余字段 | 单行文本 | 文本类型 |

4. **建立视图和过滤：**
   - 视图 1：「待跟进客户」→ 过滤 `followUpStatus="未跟进"`，按 `matchScore` 排序
   - 视图 2：「A 级客户」→ 过滤 `matchScore="A"`，按 `country` 分组
   - 视图 3：「已回复」→ 过滤 `followUpStatus="已回复"`
   - 视图 4：「已成交」→ 过滤 `followUpStatus="已成交"`

5. **后期邮件跟进模块会自动更新：**
   - 发送邮件后自动更新 `followUpStatus`、`followUpCount`、`lastFollowUpDate`、`followUpHistory`
   - 用户可在飞书实时看到跟进进展

后续每次 Claude 更新主表后，重新导入（或用「同步/覆盖」）即可；v1.5 会接飞书 API 实现自动写入。

## 六、已知边界

- 免费公开源：覆盖面和邮箱命中率有限；多为通用 `info@` 邮箱，决策人私邮难免费拿全。
- 搜"经销商"会捞到不少本地制造厂（竞品），已由打分阶段识别降级；想多找真买家，可多搜"进口商/官方授权代理"并多找 EPC。
- 欧盟客户涉及 GDPR（本批中亚/非洲风险低）；开发信合规话术属后续"发信"切片。

## 七、脚本与测试

- `workflows/lead-finder.workflow.js` —— 核心工作流。
- `scripts/merge-to-master.ps1` —— 去重并入主表；测试 `scripts/merge-to-master.tests.ps1`。
- `scripts/ingest-leads.ps1` —— JSON→当日 CSV→合并；测试 `scripts/ingest-leads.tests.ps1`。
- 运行测试：`powershell -ExecutionPolicy Bypass -File "<测试文件>"`，看到 `PASS` 即通过。
- 注意：PowerShell 脚本源码一律**纯 ASCII**（PS 5.1 在中文 Windows 按 GBK 读无 BOM 文件会乱码）；中文只出现在数据与运行时参数里，用 `-Encoding UTF8` 读写。

## Changelog

### v1 版本（已发布）
- 2026-06-22 Task 1：工作流骨架（meta/配置/schema/dryRun）——dryRun 验证通过，修复 args 以 JSON 字符串传入需 parse、查询词国名本地化。
- 2026-06-22 Task 2：并行发现阶段——`Explore` 代理联网验证通过（哈萨克斯坦实跑回 5 家真实公司）。
- 2026-06-22 Task 3：批内去重——resume 复用缓存验证 5→5 不误删。
- 2026-06-22 Task 4：抓取提取 + 验证打分——端到端验证通过，竞品/本地制造商识别生效（Alageum/AEMZ 正确降级 C，真进口商 Euroelectric 评 B）；修复 stats 误用未解析的 args。
- 2026-06-22 Task 5：持久化脚本 merge + ingest——均 TDD 通过；中文数据+中文路径集成验证零乱码、转义正确。
- 2026-06-22 Task 6：README 使用文档 + 飞书导入说明。
- 2026-06-22 Task 7：试运行验收（尼日利亚+南非 EPC，每国 8）——产出 16 家入主表 `客户库\overseas-leads-master.csv`；相关性 100%、含联系方式 14/16、A/B/C=3/8/5、4 家本地制造商被正确识别为竞品。v1 完成。

### v1.1 版本（优化版 - 进行中）
**优化目标：降低 token 消耗、提升联系方式质量、精准采购数据**

- 2026-06-22 优化 1：分步骤精准爬取（替代全页面抓取）
  - 新增"快速联系方式查询"阶段：优先获取 WhatsApp > 决策人邮箱 > 部门邮箱 > 通用邮箱，避免整页读取
  - 预期节省 60-70% token
  
- 2026-06-22 优化 2：联系方式质量升级
  - 新增 `decisionMakerContact` 字段：企业决策人邮箱（CEO/Owner/GM）
  - 新增 `emailType` 字段：区分邮箱质量（personal/department/generic）
  - 优先级系统：WhatsApp > 决策人邮箱 > 部门邮箱 > 通用邮箱
  
- 2026-06-22 优化 3：变压器等级精准化
  - 新增 `equipmentVoltageLevel` 字段：实际采购的电压等级（110kV、35kV 等）
  - 新增"采购数据查找"阶段：从项目案例、产品列表中提取具体等级
  - `equipmentTypeGuess` 仅作为 fallback，在无法获取具体等级时才推断
  - 在 notes 中标注 `⚠️` 推断值
  
- 2026-06-22 优化 4：更新 stats 统计
  - 新增细化指标：whatsapp 数、决策人邮箱、部门邮箱、通用邮箱、精准等级数
  - 用户可直观看到联系方式和数据质量的分布

- 2026-06-22 优化 5：添加跟进管理字段体系
  - 新增 `followUpStatus`：跟进状态（未跟进/已跟进/已回复/进行中/待定/无效/已成交/暂停）
  - 新增 `followUpCount`：跟进次数
  - 新增 `lastFollowUpDate`：最后跟进日期
  - 新增 `followUpHistory`：跟进历史记录（卡片式格式）
  - 预留接口供后期邮件跟进模块调用
  - 更新 CSV 落库脚本支持新字段

### v2 版本（全球化 + 联系方式质量升级 - 2026-06-23）

- 2026-06-23 国家扩展：40+ 国家（中亚→中东→南亚→东南亚→拉美→东欧）。
- 2026-06-23 联系方式质量升级：
  - 新增"快速联系方式查询"阶段，分步骤精准查询 WhatsApp/决策人邮箱/部门邮箱，替代全页面抓取。
  - WhatsApp 率从接近 0% 提升至 40%；决策人邮箱率达 60%；通用邮箱完全消除。
  - 新增 `decisionMakerContact` 字段（决策人名单）、`emailType` 字段（邮箱优先级分类）。
- 2026-06-23 字段精准化：
  - 新增 `equipmentVoltageLevel` 字段（实际采购的变压器电压等级：110kV/35kV/10kV 等）。
  - `equipmentType` 改为 fallback：仅当 equipmentVoltageLevel 为空时才推断。
- 2026-06-23 输出改中文+电气专业简写标签；新增 `followUpStatus`/`followUpCount` 字段。
- 2026-06-23 Stats 细化：新增 WhatsApp/决策人邮箱/部门邮箱/精准等级等分布指标。
- 2026-06-23 试运行验证（尼日利亚 EPC 5 家）：
  - 找到 5 家，A 级 3 家（60%）
  - 含 WhatsApp 2 家（40%），决策人邮箱 3 家（60%）
  - 精准电压等级 3 家（60%）
  - 所有新字段有效，质量显著提升。v2 版本完成。
