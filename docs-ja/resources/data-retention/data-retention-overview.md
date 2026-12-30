---
id: data-retention-overview
title: "データ保持とプライバシーの API"
sidebar_label: "データ保持とプライバシーの API"
description: "データ保持ポリシー、消去権、自動削除ワークフローを管理するための API エンドポイント"
slug: /resources/data-retention/data-retention-overview
---

### 概要

データ保持 API を使用すると、保存ポリシーの管理、GDPR／Habeas Data に準拠したライフサイクルの設定、個々のレコードやプロジェクト全体に対する手動の消去リクエストの実行が可能です。

### 利用可能なエンドポイント

| メソッド | エンドポイント | 説明 |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-ja/resources/data-retention/retrieve-data-retention-policy) | アカウントまたはプロジェクトに最終的に適用されるデータ保持ポリシーを取得します |
| `PUT` | [`/v2/client-settings/data`](/verifik-ja/resources/data-retention/update-client-retention-policy) | アカウント全体のデータ保持設定を更新 |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-ja/resources/data-retention/update-project-retention-policy) | プロジェクト単位の保持設定の上書きを構成 |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-ja/resources/data-retention/delete-document-validation-files) | 検証結果を残したまま、保存されている書類画像を消去します |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-ja/resources/data-retention/delete-app-registration-data) | 消去権: 登録者のすべての画像と個人情報を完全に削除します |
| `POST` | [`/v2/data-retention/erase`](/verifik-ja/resources/data-retention/erase-data-bulk) | 複数プロジェクトにわたる非同期の一括消去を実行 |

保持モード、メディアの種類、バックグラウンドでの自動削除の仕組みについて詳しくは、[SmartEnroll データ保持・プライバシーガイド](/verifik-ja/smartenroll/data-retention)をご覧ください。
