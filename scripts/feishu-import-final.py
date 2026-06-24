#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
飞书多维表格导入 - 简化版
用户已登录，脚本自动导入 CSV 文件
"""

import asyncio
import sys
import io
import time
from pathlib import Path

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

try:
    from playwright.async_api import async_playwright
except ImportError:
    print("Playwright not installed!")
    sys.exit(1)

FEISHU_URL = "https://ocn8snl6kcxk.feishu.cn/base/IRuJbK8NeaWNo0soKQucMFjhnXc?table=tblQNuRPnT3Ed59E"
CSV_FILE_PATH = r"G:\我的云端硬盘\客户库\overseas-leads-20260622.csv"

print("【飞书多维表格自动导入 - 最终版】\n")

async def main():
    async with async_playwright() as p:
        # 启动浏览器（显示）
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        print("【第 1 步】打开飞书多维表格...")
        try:
            await page.goto(FEISHU_URL, wait_until="domcontentloaded", timeout=60000)
        except:
            pass

        await page.wait_for_timeout(5000)  # 等待 5 秒让页面完全加载
        print("✅ 页面已加载\n")

        # 第 2 步：查找并点击导入按钮
        print("【第 2 步】查找导入按钮...")
        try:
            # 方法 1：查找所有按钮，找包含"导入"的
            buttons = await page.query_selector_all("button")
            import_btn = None

            for btn in buttons:
                text = await btn.text_content()
                if text and ("导入" in text or "Import" in text):
                    import_btn = btn
                    break

            if import_btn:
                await import_btn.click()
                print("✅ 导入按钮已点击\n")
                await page.wait_for_timeout(2000)
            else:
                # 方法 2：如果没找到按钮，可能需要打开菜单
                print("⚠️ 未找到导入按钮，尝试打开菜单...")

                # 查找菜单按钮（通常是三点或更多）
                menu_buttons = await page.query_selector_all("button[title*='menu'], button[title*='Menu'], [role='button'][aria-label*='menu']")
                if menu_buttons:
                    await menu_buttons[0].click()
                    await page.wait_for_timeout(1000)
                    print("✅ 菜单已打开，请手动找导入按钮...\n")

        except Exception as e:
            print(f"⚠️ 查找导入按钮出错：{e}\n")

        # 第 3 步：选择文件
        print("【第 3 步】等待文件选择框并上传 CSV...")
        try:
            # 等待文件输入框出现
            file_input = await page.wait_for_selector('input[type="file"]', timeout=30000)
            print("✅ 文件选择框已出现")

            # 上传文件
            await file_input.set_input_files(CSV_FILE_PATH)
            print(f"✅ CSV 文件已上传：{Path(CSV_FILE_PATH).name}\n")

            await page.wait_for_timeout(3000)

            # 第 4 步：点击导入确认
            print("【第 4 步】点击导入确认按钮...")
            buttons = await page.query_selector_all("button")
            confirm_btn = None

            for btn in buttons:
                text = await btn.text_content()
                if text and ("导入" in text or "Import" in text or "确认" in text or "Confirm" in text):
                    # 避免重复点击导入按钮
                    style = await btn.get_attribute("style")
                    if not style or "display" not in style:
                        confirm_btn = btn
                        break

            if confirm_btn:
                await confirm_btn.click()
                print("✅ 导入确认已点击")
                await page.wait_for_timeout(5000)
                print("✅ 数据导入中...\n")
            else:
                print("⚠️ 未找到确认按钮，请手动点击导入\n")

        except Exception as e:
            print(f"❌ 导入过程出错：{e}\n")
            print("📋 请手动完成导入流程\n")

        # 最后提示
        print("=" * 70)
        print("✅ 自动化流程已完成！")
        print("📋 请检查飞书中的数据是否导入成功")
        print("=" * 70)
        print("\n浏览器仍然打开，你可以继续在飞书中操作。")
        print("按 Enter 键关闭浏览器...\n")

        input()
        await browser.close()
        print("✅ 完成！")

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n⏹️  已中断")
    except Exception as e:
        print(f"\n❌ 错误：{e}")
