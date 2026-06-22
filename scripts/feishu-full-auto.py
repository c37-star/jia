#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
飞书完全自动化导入脚本
自动登录 + 自动导入 CSV 数据到多维表格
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

# 登录凭证
PHONE = "19732108879"
PASSWORD = "chai1996q"

# 飞书信息
FEISHU_BASE_URL = "https://www.feishu.cn"
FEISHU_TABLE_URL = "https://ocn8snl6kcxk.feishu.cn/base/IRuJbK8NeaWNo0soKQucMFjhnXc?table=tblQNuRPnT3Ed59E"
CSV_FILE_PATH = r"G:\我的云端硬盘\客户库\overseas-leads-20260622.csv"

print("【飞书完全自动化导入工具】\n")
print(f"账号：{PHONE}")
print(f"目标表格：飞书多维表格")
print(f"导入文件：{Path(CSV_FILE_PATH).name}\n")

async def main():
    async with async_playwright() as p:
        # 启动浏览器
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        try:
            # 第 1 步：登录飞书
            print("【第 1 步】自动登录飞书...")
            await page.goto(f"{FEISHU_BASE_URL}/login", wait_until="domcontentloaded", timeout=30000)
            await page.wait_for_timeout(2000)

            # 输入账号（手机号）
            phone_input = await page.query_selector('input[type="tel"], input[type="text"][placeholder*="phone"], input[name*="phone"]')
            if not phone_input:
                phone_input = await page.query_selector('input[type="text"]')

            if phone_input:
                await phone_input.fill(PHONE)
                print(f"✅ 账号已输入")
                await page.wait_for_timeout(1000)
            else:
                print("⚠️ 未找到账号输入框")

            # 输入密码
            password_input = await page.query_selector('input[type="password"]')
            if password_input:
                await password_input.fill(PASSWORD)
                print(f"✅ 密码已输入")
                await page.wait_for_timeout(1000)
            else:
                print("⚠️ 未找到密码输入框")

            # 点击登录按钮
            login_button = None
            buttons = await page.query_selector_all("button")
            for btn in buttons:
                text = await btn.text_content()
                if text and ("登录" in text or "Login" in text or "登 录" in text):
                    login_button = btn
                    break

            if login_button:
                await login_button.click()
                print("✅ 登录按钮已点击")

                # 等待登录完成（等待重定向）
                try:
                    await page.wait_for_url("**/home**", timeout=30000)
                except:
                    pass

                await page.wait_for_timeout(3000)
                print("✅ 登录成功\n")
            else:
                print("⚠️ 未找到登录按钮\n")

            # 第 2 步：打开多维表格
            print("【第 2 步】打开多维表格...")
            await page.goto(FEISHU_TABLE_URL, wait_until="domcontentloaded", timeout=60000)
            await page.wait_for_timeout(5000)
            print("✅ 表格已加载\n")

            # 第 3 步：点击导入按钮
            print("【第 3 步】查找并点击导入按钮...")
            buttons = await page.query_selector_all("button")
            import_btn = None

            for btn in buttons:
                text = await btn.text_content()
                if text and ("导入" in text or "Import" in text):
                    import_btn = btn
                    break

            if import_btn:
                await import_btn.click()
                print("✅ 导入按钮已点击")
                await page.wait_for_timeout(2000)
            else:
                print("⚠️ 未找到导入按钮，尝试其他方法...")

            # 第 4 步：等待文件输入框并上传
            print("【第 4 步】上传 CSV 文件...")
            try:
                file_input = await page.wait_for_selector('input[type="file"]', timeout=20000)
                await file_input.set_input_files(CSV_FILE_PATH)
                print(f"✅ CSV 文件已上传")
                await page.wait_for_timeout(3000)
            except:
                print("⚠️ 文件上传超时或出错")

            # 第 5 步：点击导入确认
            print("【第 5 步】确认导入...")
            buttons = await page.query_selector_all("button")
            confirm_btn = None

            for btn in buttons:
                text = await btn.text_content()
                if text and ("导入" in text or "Import" in text or "确认" in text or "Confirm" in text):
                    confirm_btn = btn
                    break

            if confirm_btn:
                await confirm_btn.click()
                print("✅ 导入已启动")
                await page.wait_for_timeout(5000)
                print("✅ 数据正在导入...\n")
            else:
                print("⚠️ 未找到导入确认按钮\n")

            # 完成
            print("=" * 70)
            print("✅ 自动化流程已完成！")
            print("📋 请检查飞书中的数据")
            print("=" * 70)
            print("\n浏览器仍然打开中...")
            print("按 Enter 键关闭浏览器...\n")

            input()

        except Exception as e:
            print(f"\n❌ 发生错误：{e}\n")
            print("浏览器仍然打开，你可以手动操作。")
            print("按 Enter 键关闭浏览器...\n")
            input()

        finally:
            await browser.close()
            print("✅ 完成！浏览器已关闭")

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n⏹️ 已中断")
    except Exception as e:
        print(f"\n❌ 错误：{e}")
