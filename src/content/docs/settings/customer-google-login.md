---
title: 設定會員 Google 登入
description: 連結你自己的 Google OAuth 用戶端，讓顧客使用 Google 帳號登入或註冊商店會員。
sidebar:
  order: 13
---

你可以在自己的商店提供 Google 帳號登入，讓顧客使用 Google 帳號註冊或登入會員。這項設定使用你在 Google Cloud 建立的 OAuth Client，與商家登入 NOW Store 後台的 Google 帳號設定不同。

## 啟用會員 Google 登入

先在 Google Cloud 準備商店專用的 OAuth Client ID 及 Client Secret。第一次設定必須輸入 Client Secret；Client ID 應以 `.apps.googleusercontent.com` 結尾。

1. 在商店後台開啟 **設定** > **客戶與結帳**，找到 **會員 Google 登入**。
2. 查看畫面提供的重新導向 URI 清單。
3. 在你的 Google Cloud OAuth 用戶端設定中，將畫面提供的每個 URI 加入「已授權的重新導向 URI」。各商店網域都可能有不同的 URI，請使用畫面上的完整網址。
4. 回到商店後台填寫 **Client ID** 與 **Client Secret**。
5. 勾選 **啟用會員 Google 登入**，點選 **儲存 Google 登入設定**。

儲存後，請從每個顧客可使用的商店網域實際登入一次，確認 Google 可以將顧客帶回商店。儲存憑證不代表已取得 Google 的使用核准。

已儲存的 Client Secret 不會顯示完整內容；輸入新值才會更換。請勿將 Client Secret 提供給顧客或公開張貼。

## 顧客無法使用 Google 登入

| 情況 | 如何處理 |
| --- | --- |
| 無法儲存憑證 | 確認 Client ID 格式，以及首次設定時是否填寫 Client Secret。 |
| Google 拒絕登入或無法返回商店 | 在 Google Cloud 確認用戶端已允許目前使用的商店網域及完整重新導向 URI，並核對 Google 帳號是否可以使用此應用程式。 |
| 新增或更換網域後無法登入 | 重新核對 NOW Store 提供的 URI 清單，更新 Google Cloud 設定，再逐一確認新網域可登入。 |

## 既有會員使用 Google 登入

即使 Google 帳號與既有商店會員的 Email 相同，系統也不會自動合併會員帳號。既有會員需要先登入原會員帳號，再自行連結 Google 帳號。

如果商店變更網域，請重新核對畫面列出的重新導向 URI，並更新 Google Cloud 設定。

若要停用此登入方式，取消勾選 **啟用會員 Google 登入** 並儲存。若你的商店僅限會員結帳，停用前應確認顧客仍可使用其他登入方式。
