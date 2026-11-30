---
title: 串接 LINE Pay
description: 使用 LINE Pay 合作商店的 Channel ID 及 Channel SecretKey 開放獨立 LINE Pay 付款。
sidebar:
  order: 6
---

NOW Store 支援獨立 LINE Pay 付款連線。請先[申請 LINE Pay 合作商店](https://pay.line.me/merchant-apply/tw/create-account)，確認網路商店收款服務已開通。

在 LINE Pay 合作商店後台的開發者工具取得 **Channel ID** 與 **Channel Secret Key**。如須設定伺服器 IP，請聯絡 NOW Store 客服取得相應的連線資料。詳見 [LINE Pay 官方合作商店串接說明](https://developers-pay.line.me/zh/join-as-merchant)。

## 設定金流

1. 在商店後台前往 **設定** > **金流、物流與發票**。
2. 點選 **管理服務串接**，在 **LINE Pay** 點選 **前往設定**。
3. 在金流區塊，依畫面標示的環境填寫 **Channel ID** 及 **Channel SecretKey**。
4. 開啟 **金流 啟用**，點選 **儲存設定**。
5. 在 **第一層 · Provider Payment Methods** 勾選 **LINE Pay**，儲存設定。
6. 返回 **金流、物流與發票**，在 **付款方式** 啟用要提供給顧客的項目，再儲存變更。

只在供應商頁面啟用連線與選取服務，尚未開放給顧客使用。此連線的付款方式適用新台幣（TWD）。

## 確認顧客付款

顧客選擇 LINE Pay 後，依 LINE Pay 頁面完成確認。返回商店或完成付款確認畫面後，請以訂單的實際收款結果為準。如果交易結果仍待確認，不要手動使用銀行轉帳確認收款，也不要立即要求顧客重複付款。

透過其他金流供應商提供的 LINE Pay 付款，應在該供應商的金流連線設定，不必因此另外設定獨立 LINE Pay。

## 確認設定結果

如果只希望提供獨立 LINE Pay 付款，第一層只需要勾選 **LINE Pay**，再於 **付款方式** 啟用該項目；不需要另外申請其他供應商的 LINE Pay。

若結帳無法選擇 LINE Pay，先確認這個連線的憑證與啟用狀態，再核對全店付款方式、銷售市場與交易幣別。若顧客已進入 LINE Pay 完成確認但訂單仍待付款，先核對原交易的付款結果。

如需了解連線狀態及未出現在結帳的原因，請參閱[設定金流與物流服務串接](/settings/provider-connections/)。
