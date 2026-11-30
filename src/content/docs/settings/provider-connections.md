---
title: 設定金流與物流服務串接
description: 查看 NOW Store 支援的供應商，設定金流、物流連線及憑證，並選擇提供給顧客的付款與配送方式。
sidebar:
  order: 3
---

NOW Store 支援多家金流、物流及電子發票供應商。你可以依商店的營運需求選擇供應商，並分別設定要提供給顧客的付款及配送方式。

## 支援的服務供應商

| 供應商 | 金流 | 物流 | 電子發票 |
| --- | --- | --- | --- |
| [ECPay 綠界](/providers/ecpay/) | 支援 | 支援 | 支援 |
| [NewebPay 藍新](/providers/newebpay/) | 支援 | 支援 | — |
| [PAYUNi](/providers/payuni/) | 支援 | 支援 | — |
| [SmilePay](/providers/smilepay/) | 支援 | 支援 | — |
| [PayNow](/providers/paynow/) | 支援 | 支援 | — |
| [LINE Pay](/providers/linepay/) | 支援 | — | — |
| [TapPay](/providers/tappay/) | 支援 | — | — |
| [Amego 光貿](/providers/amego/) | — | — | 支援 |
| [ezPay](/providers/ezpay/) | — | — | 支援 |

支援某家供應商，不代表你已申請或啟用該供應商的所有付款、配送或發票服務。請先向供應商申請需要的服務並取得商家憑證；個別服務以供應商目前提供的項目、商店後台所列的可用項目及你的服務合約為準。

電子發票服務的連線與啟用方式另見[串接電子發票服務](/settings/electronic-invoices/)。

## 設定金流或物流連線

1. 在商店後台開啟 **設定** > **金流、物流與發票**。
2. 點選 **管理服務串接**，在所選供應商點選 **前往設定**。
3. 在要使用的金流或物流區塊，依畫面所列環境及欄位填寫商家憑證。
4. 開啟該區塊的 **啟用 Connection** 開關，點選 **儲存設定**。
5. 憑證設定完成後，在 **第一層 · Provider Payment Methods**（金流）或 **第一層 · Provider Logistics Services**（物流）勾選要使用的服務項目，再點選 **儲存設定**。

同一家供應商的金流、物流及發票連線分開設定。例如，只設定綠界金流不會自動完成綠界物流或電子發票設定。已儲存的金鑰會遮蔽顯示；若欄位提示「留空保留現有金鑰」，不需重新輸入未變更的金鑰。

## 各供應商的憑證欄位

以下列出商店後台接受的主要欄位，請依你的服務類型填寫供應商提供的資料。畫面列出的測試環境及正式環境憑證不可混用。

| 供應商 | 金流 | 物流 |
| --- | --- | --- |
| ECPay 綠界 | Merchant ID、HashKey、HashIV | 依 B2C 或 C2C 合約填寫 Merchant ID、HashKey、HashIV |
| NewebPay 藍新 | Merchant ID、HashKey、HashIV | Merchant ID、HashKey、HashIV |
| PAYUNi | Merchant ID、HashKey、HashIV | Mer ID、HashKey、HashIV |
| SmilePay | DCVC、RVG2C、Verify key、MID | DCVC、Verify key、RVG2C |
| PayNow | 統一編號、商家交易碼 | 統一編號、商家交易碼、3DES Key、3DES IV、合作夥伴憑證（選填） |
| LINE Pay | Channel ID、Channel SecretKey | — |
| TapPay | Partner key、Merchant ID、App ID、App key | — |

使用超商取貨時，綠界、藍新及 SmilePay 可依實際合約選擇 B2C 或 C2C。綠界宅配使用 B2C 合約憑證；藍新 B2C 的超商選項限 7-ELEVEN。請依選擇的服務類型填寫對應憑證及確認後台可選的服務。

**注意：** 請勿將完整交易密碼、金鑰或憑證提供給顧客，或張貼到公開內容中。

## 啟用顧客結帳可使用的方式

在供應商連線中勾選服務，只是讓項目出現在商務設定中，並不會自動開放給顧客。

1. 返回 **金流、物流與發票**。
2. 在 **付款方式** 或 **全店運送** 的 **配送方式** 啟用要提供的方式。
3. 完成[付款方式](/settings/payment-methods/)及[配送與運費](/settings/shipping/)設定。
4. 若有其他尚未儲存的設定，點選 **儲存變更**。

如果項目未出現在顧客結帳畫面，請先確認供應商連線、已勾選的服務及商務設定是否都已啟用，再檢查商店的銷售市場、幣別、訂單金額與配送適用條件。

## 設定出貨寄件人資料

使用第三方物流前，請在 **管理服務串接** 頁面下方的 **出貨寄件人** 填寫實際寄件人的姓名、聯絡電話、郵遞區號及地址，再點選 **儲存寄件人資料**。各物流供應商共用這組寄件人資料。

若遇到交易或託運結果不明，先核對原操作及服務商紀錄，再決定是否需要重試。避免重複收款或建立另一筆物流單。
