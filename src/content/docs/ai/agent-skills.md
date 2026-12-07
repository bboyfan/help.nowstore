---
title: 使用官方 Agent Skills 與設計範本
description: 取得 NOW Store 公開的 Agent Skills 與 DESIGN.md 設計範本，快速複製提示詞協助規劃品牌視覺、製作自訂主題與優化商店外觀。
sidebar:
  order: 5
---

如果你想為商店建立一套一致的品牌視覺規格（`DESIGN.md`），或讓 AI 工具協助製作自訂主題、檢查商店頁面排版與手機版體驗，可以直接使用 NOW Store 公開的 [`bboyfan/NOW-Store-agent-skills`](https://github.com/bboyfan/NOW-Store-agent-skills) 範本庫。

這套公開資源主要服務需要客製網站外觀與品牌設計的商家、設計師及開發者；一般開店資料、商品上架與日常店務協作，請參閱[開始使用 AI 協作](/ai/overview/)。

## 目前提供的內容

| 名稱 | 用途 | 適合對象 |
| --- | --- | --- |
| `now-theme-create` | 根據品牌定位產生 `DESIGN.md` 設計規格、依 NOW Store 主題規範製作完整自訂主題並打包為 `.zip` | 想為品牌打造專屬商店主題（Theme）的商家或開發者 |
| `now-ui-polish` | 檢查並修正商店前台或頁面的排版層級、繁體中文混排斷行、無障礙操作、手機觸控與動畫效能 | 已完成初版頁面或自訂主題，想再微調細節的商家 |
| `design-templates/` | 提供空白標準範本（`TEMPLATE.md`）與 3 套不同風格的參考範本（`folio` 紙感目錄、`north` 模組硬體、`minimal` 留白畫報） | 想先定好視覺方向，再交給 AI 設計頁面或主題的人 |

## 安裝或載入官方 Skills

### 在 AI 開發工具中安裝（Claude Code、Codex、Cursor 等）

如果你在本機使用支援 Skills 的 CLI 或編輯器，可在終端機執行以下指令一鍵安裝：

```bash
npx skills add bboyfan/NOW-Store-agent-skills
```

### 在一般 AI 對話 App 中使用（不需終端機）

如果你平常使用的是網頁版或桌面版對話工具，不需執行安裝指令，只要將公開儲存庫網址或其中一份 `DESIGN.md` 範本貼進對話，再搭配下方的提示詞即可。

## 快速複製提示詞

將下方提示詞中 `[ ]` 括號內的內容換成你的品牌與需求，再複製貼到 AI 工具的對話中使用。

### 1. 產出品牌專屬的 `DESIGN.md` 設計規格

適用時機：剛開始規劃品牌風格，想在動手排版或製作主題前，先把色彩、字體與版面規矩寫清楚。

```text
請讀取 https://github.com/bboyfan/NOW-Store-agent-skills 裡的 `design-templates/TEMPLATE.md`，以及 `folio.DESIGN.md`、`north.DESIGN.md`、`minimal.DESIGN.md` 三份不同風格的範本。

我要幫我的品牌規劃一份專屬的 `DESIGN.md`：
- 品牌／商店名稱：[填入商店名稱]
- 主要商品與客群：[例如：台中手工陶瓷器皿與生活選物，客群為注重材質感的家庭與設計愛好者]
- 希望的感覺：[例如：溫潤、安靜、留白多一點，但手機瀏覽商品時價格與按鈕要清楚]
- 參考網站或截圖（選填）：[貼上參考網址，沒有可留白]

請先問我 3 到 5 個會影響設計決定的關鍵問題；等我回覆後，再產生一份遵循 NOW Store `--ds-color-*` Design Set 角色與繁體中文排版規則的 `DESIGN.md`。不要直接複製參考網站的 Logo、照片或商業付費字體檔案。
```

### 2. 使用 `now-theme-create` 製作自訂商店主題（`.zip`）

適用時機：已有確認後的 `DESIGN.md`，想建立可上傳至 NOW Store 後台 **Theme / 主題** 的自訂主題套件。

```text
請依照 https://github.com/bboyfan/NOW-Store-agent-skills 中的 `skills/now-theme-create/SKILL.md` 與 `skills/now-theme-create/references/theme-contract.md`，並使用以下確認好的 `DESIGN.md` 製作一份自訂 NOW Store 主題：

[貼上你的 DESIGN.md 內容或指定專案內的 DESIGN.md 檔案路徑]

執行要求：
1. 實作合約規定的全部 19 個商店頁面（Surface），並將元件樣式寫在 `.storefront-theme-root` 與 `@layer now-theme` 內，避免使用 `!important`。
2. 保留商店後台可自訂的 `--ds-color-*` 色彩與字體設定，不要寫死單一店家的名稱或假資料。
3. 只呈現 NOW Storefront 合約實際提供的商品、庫存與會員操作，不要虛構願望清單、站內預測搜尋、優惠券欄位或假評論。
4. 完成後檢查電腦版與手機版（包含長繁體中文商品名、單張圖片與空購物車狀態），最後打包為根目錄包含 `package.json` 且不超過 24 MiB 的標準 `.zip` 壓縮檔（排除 `node_modules` 與 `.git`）。
```

### 3. 使用 `now-ui-polish` 檢查並優化商店外觀

適用時機：頁面草稿或自訂主題已經做好，想系統性檢查電腦與手機畫面的閱讀性、對比、無障礙與互動流暢度。

```text
請依照 https://github.com/bboyfan/NOW-Store-agent-skills 中的 `skills/now-ui-polish/SKILL.md`，檢查並優化目前的[商店主題專案／頁面草稿]。

請同時檢查電腦版與手機版畫面，重點包含：
1. 資訊層級、商品名稱與價格的視覺區分是否清楚。
2. 繁體中文與英文、數字混排時的斷行與間距（不可把英文負字距套到中文上）。
3. 按鈕、表單與錯誤提示的對比度、鍵盤焦點及中文輸入法（IME）操作是否順暢。
4. 動畫效能與減弱動態（`prefers-reduced-motion`）設定是否正確，且固定側欄／購物車不會被父層 blur 或 transform 裁切。

修改時請維持原本 `DESIGN.md` 的風格方向；找不到明確依據或沒有實際看到的畫面不要猜測成問題。完成後請告訴我修改了哪些項目、實際檢查過哪些裝置與狀態，以及還有哪些項目未檢查。
```

## 使用前的注意事項

- **方案與審核限制：** 在商店後台 **Theme / 主題** 上傳自訂 `.zip` 主題需要 **Growth** 以上方案（如 Grow、PRO、Partner）。主題上傳送審後，必須等待平台審核與建置完成，才能在商店中安裝並啟用；Basic 方案仍可正常使用官方主題。
- **頁面內容與主題的分工：** 若只需要調整首頁區塊、商品清單或活動頁版面，使用[頁面編輯器](/website/page-builder/)或透過 MCP 協助建立頁面草稿即可，不一定要從頭製作整套主題。
- **實際檢查結果：** AI 建立頁面草稿或產生主題壓縮檔後，仍應親自開啟電腦版與手機版預覽，確認商品名稱、價格、規格與結帳入口都符合預期再正式公開。

相關操作：[選擇與管理主題](/website/themes/)、[自訂商店主題](/website/customize-theme/)、[使用 AI 快速設定商店](/ai/setup-store/)。
