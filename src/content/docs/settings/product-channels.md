---
title: 設定商品通路
description: 啟用 Google Merchant Center、Meta 商品目錄的商品 Feed，檢查無法刊登的商品規格並取得評論 Feed。
sidebar:
  order: 15
---

商品通路可以提供商品資料 Feed，讓外部通路依商店目前的公開商品資料匯入商品。它不同於[行銷追蹤](/settings/marketing-tracking/)；啟用 Feed 不會自動投放廣告或完成外部通路的商品審核。

## 提供 Google Merchant Center 商品 Feed

1. 在商店後台開啟 **設定** > **商品通路**。
2. 在 **Google Merchant Center** 啟用商品 Feed。
3. 複製畫面提供的 **Feed 網址**。
4. 在你的 Merchant Center 帳號新增商品資料來源，使用檔案連結的方式提供該 Feed 網址，並安排定期抓取。

目前 Google 商品 Feed 的目標國家為台灣、幣別為新台幣。請在 Merchant Center 完成商店網域的驗證與聲明，並確認使用的商店域名符合 Google 的要求。

## 提供 Meta 商品目錄 Feed

1. 前往 **設定** > **商品通路**。
2. 在 **Meta 商品目錄** 啟用商品 Feed。
3. 複製 **Feed 網址**。
4. 在 Meta 的商品目錄管理工具新增排程 Feed 資料來源，使用該網址。

Feed 的商品 ID 使用商品規格 ID，與 NOW Store 的 Meta Pixel／Conversions API 事件對應。使用商品目錄與追蹤時，請確認商品目錄與 Pixel 設定在相應的企業管理平台。

## 檢查無法刊登商品

在各通路查看 **可刊登規格** 及 **無法刊登規格** 的數量。若無法刊登，展開 **查看無法刊登的規格**，依所列原因調整商品資料，例如公開售價、可公開讀取的商品圖片及商品規格公開狀態。

未公開販售的商品不會列入商品 Feed。若商店尚無可公開使用的網域，請先[設定商店網域](/settings/domains/)。

通路開關會儲存設定，外部平台仍依自己的排程及審核狀態讀取資料。

## 提供 Google 商品評分 Feed

1. 前往 **設定** > **商品通路** 的 **Google 商品評分**。
2. 查看 **評論 Feed 網址**、Feed 狀態及可輸出的已公開評論數。
3. 依 Google 商品評分的申請及審核流程提供評論 Feed。

Feed 已可提供並不代表 Google 商品評分已開通。請在 Google 確認審核結果及最低評論數等條件。想增加真實購買評論，可[設定評論邀請](/customers/reviews/#設定評論邀請)。
