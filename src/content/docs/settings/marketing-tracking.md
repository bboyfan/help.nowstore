---
title: 設定行銷追蹤
description: 連接 Google Analytics 4、Google Tag Manager、Meta Pixel 與 Conversions API，了解買家同意對事件收集的影響。
sidebar:
  order: 14
---

你可以讓商店將購物及交易事件提供給 Google 或 Meta，協助了解顧客的購物行為及行銷成效。使用前，請在對應服務準備商店專用的識別碼或憑證。

## 設定 Google Analytics 4 或 Google Tag Manager

1. 在商店後台開啟 **設定** > **行銷追蹤**。
2. 在 **Google** 的 **載入方式** 選擇其中一種：
   - **直接載入 GA4**：填寫 **GA4 Measurement ID**，例如以 G- 開頭的識別碼。
   - **Google Tag Manager**：填寫 **GTM Container ID**，例如以 GTM- 開頭的識別碼。
3. 儲存變更。

GA4 直接載入與 GTM 不會同時啟動。使用 GTM 時，NOW Store 提供標準 dataLayer 電商事件，你需要在 GTM 容器中設定相應的 GA4 代碼與事件。避免在其他位置重複載入相同的追蹤代碼。

## 設定 Meta Pixel 與 Conversions API

1. 前往 **設定** > **行銷追蹤**。
2. 在 **Meta** 的 **整合方式** 選擇 **僅 Pixel** 或 **Pixel + Conversions API**。
3. 填寫 **Meta Pixel ID**。
4. 若使用 Conversions API，再填寫對應的存取權杖。
5. 儲存變更。

啟用 Pixel + Conversions API 時，購買事件也會由伺服器送出，並與瀏覽器 Pixel 使用相同事件 ID 協助 Meta 辨識重複事件。請勿公開存取權杖。

若要同時使用 Meta 商品目錄，請依[設定商品通路](/settings/product-channels/)確認事件與商品目錄使用相同的規格 ID。

## 了解顧客的 Cookie 同意

顧客首次造訪時可選擇 **全部接受**、**僅必要** 或 **自訂**，分析與行銷類別分別同意，預設為拒絕。未取得對應同意時，不會載入該類別的追蹤標籤，也不會傳送需要行銷同意的伺服器購買事件。

請確認商店的隱私權政策與實際追蹤用途一致。你可以在 **買家同意與狀態** 查看 Google、Meta Pixel 及 Meta Conversions API 的設定狀態。

儲存識別碼不代表外部服務已收到及正確處理所有事件。檢查事件時，請使用已同意相應類別的購物流程，並查看外部服務的事件紀錄。
