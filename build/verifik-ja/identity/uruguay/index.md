# ウルグアイの本人確認

> Verifik の KYC API でウルグアイの個人の本人確認を行います。公式ソースに接続し、数秒で個人データを確認できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/uruguay/

### Endpoint

**GET** `https://api.verifik.co/v2/uy/cedula`

documentType=CCUY、documentNumber、dateOfBirth を指定してウルグアイの身分証明を確認します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed: CCUY. Values: `CCUY`. |
| `documentNumber` | `string` | Yes | — | 書類番号。 Example: `123456789`. |
| `dateOfBirth` | `string` | Yes | — | DD/MM/YYYY. Example: `20/02/1978`. |

### Example Query

```json
{
  "documentType": "CCUY",
  "documentNumber": "123456789",
  "dateOfBirth": "20/02/1978"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCUY",
    "documentNumber": "123456789",
    "firstName": "Ana",
    "lastName": "García",
    "fullName": "Ana García"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "UY001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing dateOfBirth"
}
```

Verifik の本人確認 API は、政府の公式データを使ってウルグアイ国民の本人確認を行います。KYC（Know Your Customer）プロセスの効率化、不正防止、規制要件への対応を手間なく実現できるよう設計されています。

ユーザー、従業員、顧客の本人確認を迅速・安全・自動で行いたい企業のための連携です。

## この API は何を検証しますか？

API は公式記録に直接接続し、次の内容を検証します。

-   **氏名と CCUY 番号**: *Cédula de Ciudadanía Uruguaya*（CCUY）に対応しています。
-   **本人情報の一致**: 指定された氏名が CCUY 番号と一致することを確認します。
-   **生年月日の確認**: 生年月日が公式記録と一致するかを検証します。

これらの情報を確認することで、相手が実在し有効な書類を所持していると確信でき、なりすましや不正のリスクを大幅に下げられます。

## API リファレンス

### 注意事項

- 生年月日は必須で、一致している必要があります。

---

## 一般的なユースケース

-   **フィンテック・銀行**: 口座開設や融資申込の際に本人確認を即座に行えます。
-   **EC・配送**: プラットフォームで活動を始める前に、ユーザーや配達員を認証します。
-   **人事・採用**: 採用プロセスの中で候補者の書類を検証します。
-   **保険・医療**: 保険証券の発行や医療給付の前に本人確認を行います。

## 公式ソースと信頼性

ウルグアイ政府の公式ソースに直接接続し、検証済みの最新情報をお届けします。
すべての照会は、セキュリティと規制の基準を厳守して処理されます。

## 主なメリット

-   **コンプライアンスの自動化**: ユーザーに負担をかけずに KYC チェックを効率化し、不正を防ぎます。
-   **即時の結果**: 数秒で検証が完了し、リアルタイムのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **簡単な連携**: REST API で手軽に接続でき、対応 SDK も利用できます。

## コンプライアンスとセキュリティ

お客様のデータの安全を最優先しています。Verifik は高度な暗号化（HTTPS/TLS 1.3）と厳格なプライバシー管理基準により機密性を確保します。
サービスの可用性は 24 時間 365 日監視され、ロールベースのアクセス制御でチームのアクセスを保護します。

## Verifik について

Verifik は、ラテンアメリカ全域の本人確認、コンプライアンス、不正防止をリードするプラットフォームです。
Verifik の API は KYC、KYB、AML、生体認証のプロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチンなどの公式データソースと企業をつなぎます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/uy/cedula
```

- クエリパラメータ: `documentType`、`documentNumber`、`dateOfBirth`
