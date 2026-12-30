# ブランディング権限の取得

> 認証済みアカウントに SmartReport のホワイトラベルが含まれるか、レポートごとの追加料金がかかるかを確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Verifik Default (system_dossier) レポートで Verifik のブランド表示を隠す機能がプランに含まれるか、本番レポートごとに課金されるかを確認できる、無料の読み取り専用エンドポイントです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## レスポンスのフィールド

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `data.included` | `boolean` | 有効なプランにホワイトラベルが含まれる場合は `true` (`$0.00 / report`)。 |
| `data.addonUsd` | `number` | `systemBranding.hideVerifikBranding` が `true` の場合に、本番レポートごとに適用される追加料金 (USD)。プランに含まれる場合とサンドボックスでは `0`。 |
| `data.baseAddonUsd` | `number` | PAYG / Starter のホワイトラベル追加機能の標準料金 (レポートごとに `1.00` USD)。 |
| `data.isSandbox` | `boolean` | サンドボックスモードで呼び出した場合は `true` (ホワイトラベルのプレビューとサンプル PDF は常に `$0.00`)。 |

## 課金ルール

- **無料・読み取り専用:** このエンドポイントの呼び出しでクレジットは消費されません。
- **含まれるプラン:** `whiteLabel` 追加機能が有効なアカウント (`smartBasic`、`smartPlus`、`smartBusiness`、`smartEnterprise` と各年額プラン) は、**`$0.00 / report`** で `hideVerifikBranding: true` を設定できます。
- **Starter / PAYG アカウント:** Verifik のブランド表示を残す場合は無料です (`$0.00`)。`systemBranding.hideVerifikBranding: true` を有効にすると、最初の本番 PDF の生成、ダウンロード、メール送信、または署名付きリンクで **`+$1.00 USD / report` が 1 回だけ**課金されます (`whiteLabelChargedAt`)。同じレポートのその後のダウンロードや送信では再度課金されません。
- **プレビューとサンドボックス:** `hideVerifikBranding: true` でも常に **`$0.00`** です。
