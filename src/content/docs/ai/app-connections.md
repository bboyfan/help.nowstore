---
title: 在 AI App 中加入 NOW Store
description: 在 Claude、Codex 或 ChatGPT 設定 NOW Store MCP 遠端連線，登入授權並確認商店，或為進階工具使用手動 Token。
sidebar:
  order: 1
---

在你平常使用的 AI App 加入 NOW Store MCP，即可透過對話使用商店的資料及管理功能。建議直接使用登入授權（OAuth），不需要建立商店 API 金鑰或將帳號密碼提供給 AI。

## 開始連線前

請先[建立商店與登入帳號](/getting-started/register-login/)，並確認你可以登入要連結的商店。準備一個支援遠端 MCP 和 OAuth 的 AI App；只需要選一個，並不需要另外安裝全部工具。

**NOW Store MCP 連線網址：**

```text
https://api.nowstore.app/now/mcp
```

所有商店使用同一個網址，不需附加商店名稱、網址代稱或任何帳密。授權時會確認連結的商店。

| 你使用的 AI App | 設定方式 |
| --- | --- |
| Claude（網頁版、桌面版或 Cowork） | 從自訂連接器加入，不需輸入程式指令。 |
| Codex／ChatGPT 桌面 App 的本機 MCP 設定 | 從設定新增 Streamable HTTP 伺服器。 |
| ChatGPT 網頁版 | 使用帳號或工作區提供的自訂 MCP／外掛程式入口。 |
| Codex CLI、Claude Code | 使用終端機新增連線，適合習慣命令列的使用者。 |

各 AI App 的自訂 MCP 功能、讀寫能力與工作區管理權限可能不同。若目前的 App 或方案只能查詢，NOW Store 的寫入授權也無法讓該 App 修改資料。選擇可使用遠端 MCP 讀寫功能的客戶端，才能利用 AI 協助開店及管理商店。

## 在 Claude 加入 NOW Store

1. 開啟 Claude，前往 **Customize**（自訂）> **Connectors**（連接器）。
2. 點選 **Add**，選擇新增自訂連接器。
3. 名稱填入 `NOW Store`，貼上 NOW Store MCP 連線網址。
4. 繼續設定，選擇需要登入的 OAuth 方式，不要選擇無須登入。
5. 新增後點選 **Connect**，或依 App 提示登入。完成下方的 [NOW Store 授權](#完成-now-store-授權)。
6. 開啟新對話，從連接器選單啟用 NOW Store。

若使用公司或團隊的 Claude 帳號，可能需要組織管理者先新增連接器，再由你登入連結。各版本及最新入口請參閱 [Claude 自訂連接器教學](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)。

## 在 Codex 桌面版加入 NOW Store

1. 開啟 Codex 或提供本機 MCP 設定的 ChatGPT 桌面 App，進入設定的 **MCP servers**（MCP 伺服器）。部分版本在 **Plugins**（外掛程式）內。
2. 點選新增伺服器，填寫名稱 `now-store`、連線類型 **Streamable HTTP** 及 NOW Store MCP 連線網址。
3. 儲存，依畫面提示重新啟動或重新載入。
4. 若伺服器顯示需要驗證，點選 **Authenticate**（驗證），完成下方的 [NOW Store 授權](#完成-now-store-授權)。
5. 回到 App 確認伺服器已啟用，在可使用該 MCP 的新對話中開始工作。

最新設定方式請參閱 [OpenAI MCP 說明](https://learn.chatgpt.com/docs/extend/mcp)。

## 在 ChatGPT 網頁版加入 NOW Store

如果你的 ChatGPT 帳號與工作區支援新增自訂遠端 MCP，可以直接在 ChatGPT 中設定。

1. 在 ChatGPT 開啟 **Plugins**（外掛程式），點選新增，再選擇 **Add custom MCP server**。
2. 名稱填入 `NOW Store`，使用上方的 MCP 連線網址，驗證方式選擇 OAuth。
3. 閱讀安全提示，依畫面建立並安裝外掛程式，完成下方的 [NOW Store 授權](#完成-now-store-授權)。
4. 開啟新對話，使用 `@` 或工具選單選取剛加入的 NOW Store 連線。

若你的版本仍使用舊版自訂 App 介面，請至 **設定 > Apps（應用程式）** 的新增入口；有些帳號需要工作區管理者開放此功能。若無法使用寫入工具，建議改用支援完整遠端 MCP 操作的 Claude 或 Codex。詳細帳號限制與最新入口請參閱 [OpenAI 自訂 MCP 說明](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)。

## 使用命令列（選填）

如果已安裝 Codex CLI，可在終端機執行：

```sh
codex mcp add now-store --url https://api.nowstore.app/now/mcp
```

若尚未登入，執行 `codex mcp login now-store`，依瀏覽器提示授權。

如果使用 Claude Code，則可執行：

```sh
claude mcp add --transport http --scope user now-store https://api.nowstore.app/now/mcp
```

在 Claude Code 中使用 `/mcp` 選擇 NOW Store，依提示登入和授權。更多設定請參閱 [Codex MCP](https://learn.chatgpt.com/docs/extend/mcp) 與 [Claude Code MCP](https://code.claude.com/docs/en/mcp) 官方說明。其他支援遠端 Streamable HTTP 與 OAuth 的工具，也可使用相同的 NOW Store 連線網址，依該工具的設定方式新增。

## 完成 NOW Store 授權

以上方式都需要在 NOW Store 的授權畫面確認連結。不同 App 可能在新增連線時或第一次呼叫工具時才開啟登入畫面。

1. 在 NOW Store 授權畫面登入，確認正確的 App、商店、角色與返回網域。
2. 依[授權方式](/ai/connect-ai/#選擇授權方式)選擇需要的存取範圍，展開 **檢視及調整權限** 核對。
3. 點選 **允許**，返回 AI App。

如果管理多間商店，請分別授權所需商店。一組連線只對應一間商店；不能在聊天中只輸入另一間商店的名稱就切換資料。

## 確認連線成功

開始新對話，選擇 NOW Store 工具後，先提出只讀的要求：

> 請透過 NOW Store 查詢目前連線的商店名稱、我的角色、已授權的能力及商店設定狀態。先不要新增或修改任何資料。

核對 AI 回覆的商店名稱，以及商店後台 **AI Agent > Agent Access** 的 **已連結的 App** 中的 App、角色、授權方式和狀態。如果成功，就可以[使用 AI 快速設定商店](/ai/setup-store/)或[處理日常店務](/ai/daily-operations/)。

## 使用手動 Token（進階）

只有在進階自動化工具不支援 OAuth，但支援 Token 驗證時，才需要手動 Token。具備商店安全管理權限的成員可以：

1. 在 **AI Agent > Agent Access** 開啟 **進階：手動 Token**。
2. 填寫 **Name**（名稱）、**Expires**（到期時間，必須為未來時間），並選擇工作需要的 **Capabilities**（權限）。
3. 點選 **Create grant**。
4. 立即複製 Token，儲存在工具的安全憑證欄位，依工具指示使用 Bearer Token 驗證連接同一個 MCP 網址。Token 只在建立或輪替時顯示一次。

不要把 Token 放在聊天訊息、公開程式碼或文件。需要更新憑證時，使用 **輪替** 並在外部工具改用新的 Token；原 Token 會立即失效。不再使用時請撤銷。

## 連線或操作遇到問題

| 你遇到的情況 | 如何處理 |
| --- | --- |
| 找不到新增 MCP／自訂連接器的入口 | 確認 App、方案及工作區權限，或改用支援的 AI App。 |
| 授權後 AI 未使用 NOW Store | 確認連接器在這次對話已啟用，必要時重新載入工具並開啟新對話。 |
| 連結到錯誤商店 | 停止修改，重新為正確商店授權，再用只讀要求驗證。 |
| 連線已過期或撤銷 | 從原 App 重新連結；手動 Token 過期時由安全管理者建立新 Token。 |
| App 缺少操作授權 | 從原 App 重新發起授權並勾選需要的權限；只重新登入不會增加權限。 |
| 商店角色沒有操作權限 | 請店主確認團隊角色或由具備權限的成員操作；重新授權無法擴大原角色。 |
| 功能受商店方案或外部 App 限制 | 確認阻擋原因，調整方案或客戶端；不需要重複建立連線。 |

仍無法連線時，[聯絡 NOW Store 客服](/account/support/)，提供 AI App 及版本、發生問題的步驟、錯誤訊息和時間。不要提供 Token、密碼或驗證碼。
