---
title: 串接 TapPay
description: 使用 TapPay Partner key、Merchant ID、App ID 與 App key 啟用信用卡付款。
sidebar:
  order: 7
---

NOW Store 支援 TapPay 信用卡付款。先向 TapPay 申請商家與收單服務，依[TapPay Portal 官方教學](https://docs.tappaysdk.com/tutorial/zh/portal.html)完成商家及網站應用程式設定。

準備 **Partner key**、**Merchant ID**、**App ID** 與 **App key**。應用程式需符合你的商店實際對外網域及所選環境；TapPay 如果要求設定伺服器來源 IP，請聯絡 NOW Store 客服確認資料。不要使用個人電腦 IP 取代平台的來源 IP。

## 設定金流

1. 在商店後台前往 **設定** > **金流、物流與發票**。
2. 點選 **管理服務串接**，在 **TapPay** 點選 **前往設定**。
3. 在金流區塊，依畫面標示的環境填寫 **Partner key**、**Merchant ID**、**App ID** 及 **App key**。
4. 開啟 **金流 啟用**，點選 **儲存設定**。
5. 在 **第一層 · Provider Payment Methods** 勾選合約已開通的付款方式，儲存設定。
6. 返回 **金流、物流與發票**，在 **付款方式** 啟用要提供給顧客的項目，再儲存變更。

只在供應商頁面啟用連線與選取服務，尚未開放給顧客使用。此連線的付款方式適用新台幣（TWD）。

可用的付款方式為信用卡及信用卡 3、6、12、24 期。分期須已有對應的銀行及 TapPay 合約。若只提供一次付清，第一層勾選 **信用卡 (TapPay)** 並在 **付款方式** 啟用；其他分期項目不必勾選。

顧客在結帳使用安全的 TapPay 付款欄位，不需要把完整卡號交給商家或 AI。之後請在訂單中確認付款結果。

若更換[主要網域](/settings/domains/)，請一併核對 TapPay 網站應用程式的網域設定。

## 確認設定結果

使用商店目前的對外網域開啟符合幣別及配送條件的結帳頁，確認 TapPay 信用卡輸入欄位可正常載入。

若付款方式有顯示但欄位無法使用，請核對 **App ID**、**App key**、所選環境及 TapPay 網站應用程式設定。若顧客已送出付款、結果仍待確認，先查看該訂單的實際付款狀態，不要要求顧客再次輸入信用卡。

如需了解連線狀態及未出現在結帳的原因，請參閱[設定金流與物流服務串接](/settings/provider-connections/)。
