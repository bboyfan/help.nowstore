# NOW Store 說明中心

商家版 Help 使用 Astro Starlight，內容以台灣繁體中文撰寫。

- [NOW Store 官方網站](https://nowstore.app/)
- [NOW Store 說明中心](https://help.nowstore.app/)
- [AI 文件索引（llms.txt）](https://help.nowstore.app/llms.txt)

## 開發

使用 Node.js 24（LTS）。

```sh
npm ci
npm run dev
npm run build
```

本機預覽正式建置：`npm run preview`。

## 寫作

先閱讀 [WRITING_GUIDE.md](WRITING_GUIDE.md) 與 [AGENTS.md](AGENTS.md)。商家文章存於 `src/content/docs/`，使用 Markdown frontmatter 的 `title`、`description`。H1 由網站產生；正文從段落或 H2 開始。

`draft: true` 僅排除網站建置、搜尋與 AI 索引，**不是保密機制**。未準備公開的內容、內部查證紀錄與真實商家或顧客資料，請留在私有工作區，不要提交至此 repo 的任何分支。已提供且操作可確認的功能依正常使用情境完成文件。

若要回報文件錯誤或提出修改，請附上說明文章的網址及建議的文字；不要在公開 Issue 或 Pull Request 貼上密碼、金鑰、真實訂單或顧客個資。商店個別問題請使用[客服支援](https://help.nowstore.app/account/support/)。

### 搜尋與 AI

Starlight 依 `site` 產生正式網站的 sitemap；`public/robots.txt` 提供 sitemap 入口。Cloudflare 靜態資源的 `_headers` 將 Markdown 對應至正式 HTML 網址，並避免預覽網址被搜尋引擎收錄。

同一份文章自動產生 HTML、相對應的 `.md` 文件與簡短的 `/llms.txt` 索引。首頁的 Markdown 位於 `/index.md`。不另維護一套 AI 正文。

## 部署

使用 Cloudflare Workers Static Assets（Worker 名稱 `nowstore-help`，設定於 `wrangler.jsonc`），建置命令 `npm run build`、靜態輸出目錄 `dist/`，自訂網域為 `https://help.nowstore.app`（見 `astro.config.mjs`）。

本機以 Workers 環境預覽：`npx wrangler dev`。推送至 `main` 分支時由 Cloudflare Workers Builds 自動執行 `npx wrangler deploy` 更新部署。
