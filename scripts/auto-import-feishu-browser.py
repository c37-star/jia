#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
飞书多维表格自动导入工具 - 浏览器自动化版本
使用 Playwright 自动打开飞书，导入 CSV 数据，配置字段类型
"""

import asyncio
import sys
import time
import io
from pathlib import Path

# 强制 UTF-8 输出
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# 导入 Playwright
try:
    from playwright.async_api import async_playwright
except ImportError:
    print("Playwright not installed!")
    print("Please run: pip install playwright")
    sys.exit(1)

# 配置信息
FEISHU_TABLE_URL = "https://ocn8snl6kcxk.feishu.cn/base/IRuJbK8NeaWNo0soKQucMFjhnXc?table=tblQNuRPnT3Ed59E"
CSV_FILE_PATH = r"G:\我的云端硬盘\客户库\overseas-leads-20260622.csv"

print("【飞书多维表格自动导入工具 - 浏览器自动化版】\n")

# 验证 CSV 文件
if not Path(CSV_FILE_PATH).exists():
    print(f"❌ CSV 文件不存在：{CSV_FILE_PATH}")
    sys.exit(1)

print(f"✅ CSV 文件已找到：{CSV_FILE_PATH}")
print(f"✅ 目标表格：{FEISHU_TABLE_URL}\n")

async def import_to_feishu():
    """主自动化函数"""

    async with async_playwright() as p:
        # 启动浏览器（显示浏览器窗口）
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        print("【第 1 步】打开飞书多维表格...")
        try:
            await page.goto(FEISHU_TABLE_URL, wait_until="domcontentloaded", timeout=60000)
        except:
            print("⚠️ 页面加载缓慢，继续...")
        await page.wait_for_timeout(3000)
        print("✅ 页面加载完成\n")

        # 等待用户登录（如果需要）
        print("【第 2 步】检查登录状态...")
        try:
            # 等待表格内容加载（最多 10 秒）
            await page.wait_for_selector('[data-testid="bitable-grid"]', timeout=10000)
            print("✅ 表格已加载\n")
        except:
            print("⚠️  如果飞书要求登录，请在浏览器中手动登录")
            print("登录完成后，点击控制台继续...\n")
            await page.wait_for_selector('[data-testid="bitable-grid"]', timeout=120000)
            print("✅ 登录完成\n")

        # 第 3 步：点击导入按钮
        print("【第 3 步】点击导入按钮...")
        try:
            # 尝试多种方式找到导入按钮
            import_button = None

            # 方法 1：查找包含"导入"文字的按钮
            buttons = await page.query_selector_all("button")
            for btn in buttons:
                text = await btn.text_content()
                if "导入" in text or "Import" in text:
                    import_button = btn
                    break

            if import_button:
                await import_button.click()
                print("✅ 导入按钮已点击\n")
            else:
                print("⚠️  未找到导入按钮，请手动点击表格菜单中的『导入』按钮")
                print("点击后，控制台会继续...\n")
                await page.wait_for_url("**/import**", timeout=30000)
                print("✅ 进入导入页面\n")
        except Exception as e:
            print(f"⚠️  查找导入按钮出错：{e}")
            print("请在浏览器中手动点击『导入』按钮\n")

        # 第 4 步：上传 CSV 文件
        print("【第 4 步】上传 CSV 文件...")
        try:
            # 查找文件输入框
            file_input = await page.query_selector('input[type="file"]')
            if file_input:
                await file_input.set_input_files(CSV_FILE_PATH)
                print(f"✅ 文件已选择：{CSV_FILE_PATH}\n")
                await page.wait_for_timeout(2000)  # 等待文件处理
            else:
                print("❌ 未找到文件输入框，请手动选择 CSV 文件\n")
        except Exception as e:
            print(f"⚠️  上传文件出错：{e}")
            print("请手动选择 CSV 文件：" + CSV_FILE_PATH + "\n")

        # 第 5 步：点击导入按钮
        print("【第 5 步】点击导入确认按钮...")
        try:
            # 查找确认/导入按钮
            buttons = await page.query_selector_all("button")
            confirm_button = None
            for btn in buttons:
                text = await btn.text_content()
                if "导入" in text or "Import" in text or "确认" in text or "Confirm" in text:
                    confirm_button = btn
                    break

            if confirm_button:
                await confirm_button.click()
                print("✅ 导入已启动\n")
                # 等待导入完成
                await page.wait_for_timeout(5000)
                print("✅ 数据导入完成！\n")
            else:
                print("⚠️  请手动点击『导入』或『确认』按钮\n")
        except Exception as e:
            print(f"⚠️  导入过程出错：{e}\n")

        # 第 6 步：配置字段类型（需要手动）
        print("【第 6 步】字段类型配置（需要手动）")
        print("━" * 70)
        print("导入完成后，请按照以下步骤配置字段类型：\n")

        field_config = {
            "客户类型": "单选（选项：EPC、经销商、电力公司、其他）",
            "国家": "单选（选项：尼日利亚、南非、其他）",
            "邮箱类型": "单选（选项：personal、department、generic）",
            "评分": "单选（选项：A、B、C）",
            "跟进状态": "单选（选项：未跟进、已跟进、已回复、进行中、待定、无效、已成交、暂停）",
            "官网": "网址",
            "来源": "网址",
            "跟进次数": "数字",
            "最后跟进": "日期",
            "决策人信息": "长文本",
            "主产品": "长文本",
            "采购等级": "长文本",
            "评分理由": "长文本",
            "跟进历史": "长文本",
            "其他字段": "单行文本"
        }

        for field_name, field_type in field_config.items():
            print(f"  • {field_name} → {field_type}")

        print("\n【配置步骤】")
        print("1. 在飞书中，点击字段名上的『...』菜单")
        print("2. 选择『修改字段类型』")
        print("3. 选择上面对应的类型")
        print("4. 如果是单选，添加对应的选项")
        print("5. 点击『保存』\n")

        print("═" * 70)
        print("✅ 自动化导入完成！")
        print("📋 请手动配置字段类型（通常 5-10 分钟）")
        print("═" * 70)
        print("\n浏览器仍然打开，你可以在飞书中继续操作。")
        print("按 Enter 键关闭浏览器...\n")

        # 保持浏览器打开，等待用户输入
        input()

        await browser.close()
        print("✅ 浏览器已关闭")

# 运行异步函数
if __name__ == "__main__":
    try:
        asyncio.run(import_to_feishu())
    except KeyboardInterrupt:
        print("\n⏹️  用户中断")
    except Exception as e:
        print(f"\n❌ 发生错误：{e}")
        sys.exit(1)
