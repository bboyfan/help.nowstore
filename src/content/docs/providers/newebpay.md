---
title: 串接 NewebPay 藍新
description: 設定藍新金流與超商物流，選擇 B2C 或 C2C 合約與實際可用的超商。
sidebar:
  order: 2
---

NOW Store 支援 NewebPay 藍新金流及超商物流。先從[藍新金流官網](https://www.newebpay.com/)申請所需的服務；物流申請與作業流程可參閱[藍新物流說明](https://www.newebpay.com/website/Page/content/logistic_step_by_step)。

## 設定金流

1. 在商店後台前往 **設定** > **金流、物流與發票**。
2. 點選 **管理服務串接**，在 **NewebPay 藍新** 點選 **前往設定**。
3. 在金流區塊，依畫面標示的環境填寫 **Merchant ID**、**HashKey** 及 **HashIV**。
4. 開啟 **金流 啟用**，點選 **儲存設定**。
5. 在 **第一層 · Provider Payment Methods** 勾選合約已開通的付款方式，儲存設定。
6. 返回 **金流、物流與發票**，在 **付款方式** 啟用要提供給顧客的項目，再儲存變更。

只在供應商頁面啟用連線與選取服務，尚未開放給顧客使用。此連線的付款方式適用新台幣（TWD）。

支援的付款選項包含線上刷卡、ATM 櫃員機轉帳、WebATM、超商代碼、超商條碼、TWQR、Apple Pay 與 LINE Pay。此處的 LINE Pay 是藍新提供的付款方式，與獨立 [LINE Pay 連線](/providers/linepay/)不同。

## 設定物流

1. 在商店後台前往 **設定** > **金流、物流與發票**。
2. 點選 **管理服務串接**，在 **NewebPay 藍新** 點選 **前往設定**。
3. 在物流區塊填寫 **Merchant ID**、**HashKey** 及 **HashIV**。
4. 在 **CVS shipping type** 選擇 **CVS B2C (7-ELEVEN only)** 或 **CVS C2C**，開啟 **物流 啟用** 並儲存。
5. 在 **第一層 · Provider Logistics Services** 選擇適用服務，儲存設定。

| 合約 | 可選的超商 |
| --- | --- |
| CVS B2C（大宗寄倉） | 7-ELEVEN |
| CVS C2C（店到店） | 7-ELEVEN、全家、萊爾富（依合約） |

若要提供全家取貨，請使用已開通的 C2C 合約及對應憑證。選用 B2C 時，全家及萊爾富不能啟用。

**注意：** 藍新已公告終止 OK 超商店到店物流，最後寄件日為 2026 年 6 月 5 日。即使後台仍列出 OK，請不要為新訂單啟用此服務。詳見[藍新官方公告](https://www.newebpay.com/info/news/news_detail?post_data=9126db89b1c2d7357cbb46b1bf7503e35cd945591a2d18ae0d373d082884da63)。

物流連線啟用後，返回供應商清單填寫並儲存 **出貨寄件人**，再於 **金流、物流與發票** 啟用[配送方式與運費](/settings/shipping/)。

取號及列印標籤請參閱[建立物流單與列印貨運標籤](/orders/logistics-labels/)。

## 確認設定結果

例如你只希望提供藍新信用卡與 LINE Pay 收款，請在第一層選取 **線上刷卡 (藍新金流)**、**LINE Pay (藍新金流)**，再於 **付款方式** 啟用這兩個項目，其他方式可以不勾選。

若同時提供超商配送，核對物流合約類型與寄件人設定，從結帳選擇適用超商、確認門市選取及運費；成立訂單後再核對實際付款與出貨結果。

若找不到已開通的付款或配送方式，請參閱[設定金流與物流服務串接](/settings/provider-connections/)。
