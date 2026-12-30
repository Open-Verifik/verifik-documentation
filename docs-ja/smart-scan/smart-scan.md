---
id: smart-scan
title: "Smart Scan"
description: "Scan Agent（POST /v2/ocr/scan-agent）、Scan Prompt、書類ライブネス連携、SmartScan 検証履歴（/v2/document-validations）による AI 書類データ抽出。"
slug: /smart-scan
---

# Smart Scan

**Smart Scan** は、Verifik の書類データ抽出・真正性確認・監査スイートです。世界中の身分証と業務書類に対応するインテリジェント OCR の **Scan Agent**（`POST /v2/ocr/scan-agent`）、独自テンプレートで抽出する **Scan Prompt**（`POST /v2/ocr/scan-prompt`）、なりすまし対策の**書類ライブネス**（`POST /v2/document-liveness`）、抽出記録の検索・監査・手動審査に使う **SmartScan 書類検証履歴 API**（`/v2/document-validations`）で構成されます。

:::tip OCR と書類ライブネスを組み合わせる
項目の抽出や公的登録の照会の前に、[書類ライブネス](/verifik-ja/resources/document-liveness)を使って、提出された写真が画面の再撮影、コピー、顔写真の差し替え、デジタル加工ではなく、本物の現物書類であることを確認してください。`documentValidationId` を渡せば、保存済みの SmartScan 記録に対して再実行することもできます。
:::

---

## OCR エンジン

| エンジン | エンドポイント | おすすめの用途 | ステータス |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-ja/ocr-engines/scan-agent)** *（推奨）* | `POST /v2/ocr/scan-agent` | 世界各国の身分証、パスポート、運転免許証、MRZ、コロンビアの PDF417 バーコード（`colombianBarcodeValidation`）、構造化 JSON 抽出のための主要エンジン | **メイン（推奨）** |
| **[Scan Prompt](/verifik-ja/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | 請求書、証明書、契約書など任意の書類向けの、プロンプト/テンプレートによる抽出 | **有効** |
| **[Scan Studio](/verifik-ja/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | 旧 OCR エンドポイント | **非推奨: Scan Agent へ移行してください** |

### クイックスタート: Scan Agent（`POST /v2/ocr/scan-agent`）

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

対応書類、レスポンススキーマ、コロンビアの PDF417 バーコードの照合については、[Scan Agent API リファレンス](/verifik-ja/ocr-engines/scan-agent)をご覧ください。

---

## SmartScan 書類検証履歴（`/v2/document-validations`）

SmartScan または SmartEnroll で処理された書類ごとに、抽出された OCR 項目、署名付き画像 URL、公的情報源の検証結果、紐付けられた `documentLiveness` 分析を含む `DocumentValidation` 記録が作成され、保存されます。

### 主なエンドポイント

| メソッド | エンドポイント | 目的 |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | ページ分割とライブネスのフィルターで書類スキャンを一覧・検索 |
| `GET` | `/v2/document-validations/summary` | KPI の集計値と、書類ライブネスの合格/なりすましの内訳を取得 |
| `GET` | `/v2/document-validations/:id` | OCR 項目、署名付き画像 URL、登録照合結果、`documentLiveness` を含む 1 件のスキャンを取得 |
| `PUT` | `/v2/document-validations/:id/manual-verification` | 書類検証を手動で承認または却下 |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | 氏名一致の手動判断（`namesMatch`、`note`）を記録し、`document_validation_manual_name_reviewed` Webhook を送信 |

### `GET /v2/document-validations` のクエリフィルター

| クエリパラメータ | 型 | 説明 |
| --- | --- | --- |
| `search` | `string` | 抽出された氏名、書類番号、記録 ID で検索 |
| `status` | `string` | 検証ステータスで絞り込み（例: `VALIDATED`、`FAILED`、`NEEDS_MANUAL_VERIFICATION`、`ASSESSING`） |
| `documentType` | `string` | 書類の種類で絞り込み（`CC`、`CE`、`PA`、`DNI`、`INE`、`RG` など） |
| `hasDocumentLiveness` | `boolean` | `DocumentLiveness` チェックが紐付いている（`true`）、または紐付いていない（`false`）記録で絞り込み |
| `livenessStatus` | `string` | 書類ライブネスの判定で絞り込み: `live`、`spoof`、`none` |
| `page` / `perPage` | `number` | ページネーションの制御 |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 既存のスキャンに書類ライブネスを再実行する

保存済みの SmartScan 記録に書類ライブネスを実行または再実行するには、`documentValidationId` を指定して `POST /v2/document-liveness` を呼び出します。

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

新しい `DocumentLiveness` 記録は `DocumentValidation.documentLiveness` に自動で紐付き、SmartScan のフィルター（`hasDocumentLiveness`、`livenessStatus`）を更新し、登録済みの Webhook に `document_liveness_completed` または `document_liveness_failed` を送信します。

---

## Verifik MCP での SmartScan の利用

`https://mcp.verifik.co/mcp` に接続した AI エージェントは、専用ツールで SmartScan の履歴を直接管理できます。
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness`（`documentValidationId` による再実行に対応）

設定手順は [AI・MCP ガイド](/verifik-ja/ai/mcp)をご覧ください。

---

## 関連ドキュメント

- [Scan Agent API リファレンス](/verifik-ja/ocr-engines/scan-agent) — メインの OCR エンジン（`POST /v2/ocr/scan-agent`）
- [Scan Prompt API リファレンス](/verifik-ja/ocr-engines/scan-prompt) — カスタムプロンプトによる抽出（`POST /v2/ocr/scan-prompt`）
- [書類ライブネスの概要](/verifik-ja/resources/document-liveness): 4 つのパイプラインによる書類のなりすまし対策
- [書類検証オブジェクト](/verifik-ja/resources/the-document-validation-object): `documentLiveness` と `manualReviewLog` を含む完全なスキーマ
- [プランと料金](/verifik-ja/plans-and-pricing): SmartScan と書類ライブネス共通の世界統一サブスクリプション割引
