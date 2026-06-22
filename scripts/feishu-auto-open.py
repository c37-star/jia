#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
简单版本：自动打开飞书多维表格
用户可以在浏览器中手动导入 CSV
"""

import subprocess
import webbrowser
import sys
import io
import time

# 强制 UTF-8 输出
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# 飞书表格 URL
FEISHU_URL = "https://ocn8snl6kcxk.feishu.cn/base/IRuJbK8NeaWNo0soKQucMFjhnXc?table=tblQNuRPnT3Ed59E"
CSV_FILE_PATH = r"G:\我的云端硬盘\客户库\overseas-leads-20260622.csv"

print("【飞书多维表格自动导入助手】\n")
print("CSV 文件：" + CSV_FILE_PATH)
print("目标表格：" + FEISHU_URL + "\n")

print("━" * 70)
print("【第 1 步】打开飞书表格...")
print("━" * 70)

# 打开浏览器
webbrowser.open(FEISHU_URL)
print("✅ 浏览器已打开飞书多维表格\n")

time.sleep(2)

print("━" * 70)
print("【第 2 步】手动导入 CSV（按以下步骤）")
print("━" * 70)
print("""
1️⃣  在飞书表格中，点击表格顶部菜单中的 【导入】 按钮
   （通常在右上角或表格工具栏）

2️⃣  选择 CSV 文件：
   """ + CSV_FILE_PATH + """

3️⃣  选择 UTF-8 编码

4️⃣  点击 【导入】 按钮

5️⃣  确认导入完成

如果看不到导入按钮，尝试：
  • 点击表格右上角的「⋯」菜单
  • 在下拉菜单中找『导入』
""")

print("\n━" * 70)
print("【第 3 步】配置字段类型（导入后）")
print("━" * 70)
print("""
导入完成后，需要配置以下字段类型：

✓ 单选字段：
  • 客户类型 → 选项：EPC、经销商、电力公司、其他
  • 国家 → 选项：尼日利亚、南非、其他
  • 邮箱类型 → 选项：personal、department、generic
  • 评分 → 选项：A、B、C
  • 跟进状态 → 选项：未跟进、已跟进、已回复、进行中、待定、无效、已成交、暂停

✓ 网址字段：
  • 官网
  • 来源

✓ 数字字段：
  • 跟进次数

✓ 日期字段：
  • 最后跟进

✓ 长文本字段：
  • 决策人信息
  • 主产品
  • 采购等级
  • 评分理由
  • 跟进历史

✓ 其他字段保持为单行文本

配置方法：
  1. 点击字段名
  2. 选择【修改字段类型】
  3. 选择对应的类型
  4. 点击【保存】
""")

print("\n━" * 70)
print("✅ 浏览器已打开！")
print("⏳ 现在请按照上面的步骤手动导入...")
print("完成后，按 Enter 键结束这个程序\n")
print("━" * 70)

# 等待用户输入
input()

print("\n✅ 导入完成！")
print("💡 如果需要再次导入其他数据，运行这个脚本即可。\n")
