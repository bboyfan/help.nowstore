# NOW Store 說明中心

商家版 Help 使用 Astro Starlight，內容以台灣繁體中文撰寫。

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

功能尚未提供、規格未定，或關鍵操作尚無法確認時設為 `draft: true`，不納入正式建置、搜尋與 AI 索引。已提供且操作可確認的功能依正常使用情境完成文件；平台內部部署、外部驗收及寄送權限不構成文件發布門檻。確認可發布後移除草稿設定，並視需要在 `astro.config.mjs` 新增導覽分類。

同一份文章自動產生 HTML、相對應的 `.md` 文件與簡短的 `/llms.txt` 索引。首頁的 Markdown 位於 `/index.md`。不另維護一套 AI 正文。

## 部署

使用 Cloudflare Workers Static Assets（Worker 名稱 `nowstore-help`，設定於 `wrangler.jsonc`），建置命令 `npm run build`、靜態輸出目錄 `dist/`，自訂網域為 `https://help.nowstore.app`（見 `astro.config.mjs`）。

本機以 Workers 環境預覽：`npx wrangler dev`。推送至 `main` 分支時由 Cloudflare Workers Builds 自動執行 `npx wrangler deploy` 更新部署。
