---
title: 在 AI App 中加入 NOW Store
description: 使用 NOW Store MCP 連線授權支援的 AI App，或為進階自動化工具建立手動 Token。
sidebar:
  order: 4
---

你可以透過 NOW Store 的 MCP（Model Context Protocol）連線，讓支援外部 MCP 服務的 AI App 使用店務工具。連線與個別商店及成員角色相連，不需要把商店後台密碼提供給 AI。

## 使用 App 登入授權

在 ChatGPT、Claude、Codex 等你使用的 AI App 中，確認目前的帳號、方案與客戶端支援遠端 MCP 服務及相應的登入授權方式。不同 App 的新增連線入口可能不同。

1. 在 AI App 的外部工具或 MCP 連線設定新增 NOW Store。
2. 使用 NOW Store MCP 服務網址：`https://api.nowstore.app/now/mcp`。
3. 如果 App 支援 OAuth 登入授權，依指示開啟 NOW Store 授權畫面並登入。
4. 確認商店、App 名稱、角色及要求的權限，再選擇適合的[授權方式](/ai/connect-ai/#選擇授權方式)。
5. 完成授權後回到 AI App，確認工具可以查詢你所選商店的資料，例如詢問「幫我確認目前連線的商店，以及今天待出貨訂單數」。

在商店後台的 **Agent Access** 可以找到已連結 App、代表的角色、授權方式、最後使用及狀態。

## 使用手動 Token

若自動化工具不支援 OAuth，但支援以 Token 驗證的 MCP 服務，具備商店安全管理權限的成員可以建立手動 Token。

1. 在 **Agent Access** 開啟 **進階：手動 Token**。
2. 填寫 **Name**（名稱）、**Expires**（到期時間，必須為未來時間），並選擇任務所需的最少操作權限。
3. 點選 **Create grant**。
4. 立即複製 Token，存到工具提供的安全憑證欄位。Token 只在建立或輪替時顯示一次。

不要把 Token 放在一般聊天訊息、公開程式碼或文件。需要更新憑證時，使用 **輪替** 並在外部工具改用新的 Token；原 Token 會失效。若不再使用，點選 **撤銷**。

## 無法使用已連線的工具

在 **Agent Access** 查看這次連線的商店、代表的角色、最後使用時間及狀態。

| 你遇到的情況 | 處理方式 |
| --- | --- |
| 連線已過期或已撤銷 | 從原 App 重新發起連結；手動 Token 過期時請透過具備安全管理權限的成員建立新 Token。 |
| 帳號有操作權限，但 App 未獲授權 | 從原 App 重新連結，勾選這次工作需要的權限；只重新登入原 App 不會擴大授權。 |
| 本身的商店角色沒有操作權限 | 聯絡店主確認角色與工作需求，不要以其他連線繞過權限。 |
| App 不支援連線或登入授權 | 確認 App 是否支援遠端 MCP 及相應的授權方式；擴大商店權限不能解決 App 相容性問題。 |
