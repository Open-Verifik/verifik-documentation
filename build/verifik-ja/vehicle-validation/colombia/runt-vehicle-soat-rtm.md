# RUNT の SOAT・RTM 検証

> コロンビアの車両の強制保険（SOAT）と技術検査（RTM）の状況を確認できます。交通規則の遵守に役立つリアルタイム API です。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/runt-vehicle-soat-rtm/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

コロンビアの車両の強制保険（SOAT）と技術検査（RTM）の状況を確認できます。交通規則の遵守に役立つリアルタイム API です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 書類の種類。使用できる値: CC、CE、PA、RC、NIT。 |
| `documentNumber` | `string` | Yes | — | 車両所有者の書類番号（スペースやピリオドなし）。 Example: `123456789`. |
| `plate` | `string` | Yes | — | 照会する車両のナンバー。 Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "plate": "XXXXX",
    "vehicleInformation": {
      "color": "PLATEADO",
      "brand": "CHERY",
      "line": "QQ3 SQR7080 S116",
      "status": "ACTIVO",
      "enrollmentDate": "07/10/2010",
      "plate": "XXXXX"
    },
    "soat": {
      "valid": true,
      "expeditionDate": "10/09/2021",
      "dueDate": "11/09/2022",
      "coverageStartDate": "12/09/2021",
      "soatNumber": "XXXXXX"
    },
    "techReview": {
      "valid": true,
      "reviewNumber": "XXXXX",
      "expeditionDate": "12/09/2021",
      "dueDate": "12/09/2022",
      "requireTechReview": true
    },
    "consultationDateTime": "2022-03-03T17:10:00.568Z"
  },
  "signature": {
    "dateTime": "March 3, 2022 12:10 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n. missing plate\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

Verifik の SOAT・RTM 検証 API は、コロンビアで登録された車両の必須書類である交通事故強制保険（SOAT）と機械技術検査（RTM）の状況をリアルタイムで提供します。

このサービスは、車両がコロンビアの交通規則に準拠していることを確認するために重要で、違反金や法的問題の防止に役立ちます。

## API はどのような情報を返しますか？

ナンバーと所有者の書類で照会すると、API は次の情報を返します。

-   **SOAT のステータス**: 有効性、証券番号、保険会社、発行日と有効期限。
-   **RTM のステータス**: 有効性、証明書番号、検査センター、発行日と有効期限。
-   **車両の詳細**: メーカー、ライン、モデル、色、登録ステータス。
-   **所有者の確認**: 車両に関連付けられた書類番号の確認。

## ビジネスでのユースケース

RUNT の SOAT・RTM 照会 API は、次の用途で広く利用されています。

-   **保険会社**: 新規証券の発行や保険金請求の処理前に、現在の補償を確認します。
-   **車両管理**: 有効期限を自動的に監視し、更新を計画します。
-   **配車アプリ**: ドライバーの車両が法的に営業可能な状態であることを確認します。
-   **交通当局**: 遵守状況の確認と取り締まりを自動化します。

## コンプライアンスとデータ品質

### コンプライアンス、可用性、正確性

API は RUNT などの公式ソースに直接接続し、次を保証します。

-   検証済みの最新情報。
-   高い可用性と最適な応答時間。
-   交通法規の遵守。

### その他の技術情報

-   **メソッド**: GET
-   **レスポンス形式**: JSON
-   **更新頻度**: リアルタイム
-   **公式ソース**: コロンビア RUNT
-   **対象範囲**: 全国

## Verifik について

Verifik は、ラテンアメリカ全域の公式データソースと企業をつなぐ本人確認・コンプライアンスのプラットフォームです。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- クエリパラメータ: `documentType`、`documentNumber`、`plate`
