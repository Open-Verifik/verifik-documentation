# 国連（ONU）身元照会

> 個人または法人が国連の制裁リストに掲載されているかをシンプルかつ効率的に確認できる API です。文書タイプや文書番号などの識別情報を送信することで、国際制裁の対象であるかを迅速に判別できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

documentType と documentNumber、または fullName を用いて、対象者または法人が国連の制裁リストに掲載されているかを照会します。取引相手のスクリーニングにおいて、グローバルなコンプライアンス、KYC、AML ワークフローの結果として活用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 照会する文書タイプ。 Example: `CC`. |
| `documentNumber` | `string` | No | — | 照会する文書番号。スペースやドットを含めずに入力してください。 Example: `80251972`. |
| `fullName` | `string` | No | — | documentType と documentNumber の代わりに、対象者または企業の氏名を直接指定できます。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO: 料金・課金モデル**
- **氏名検索（`fullName` 指定）:** ドキュメント情報が併用された場合でも、`world_api_onu`（標準料金 **$0.10**）で課金されます。
- **ドキュメント検索（`fullName` なしで `documentType` + `documentNumber` 指定）:** 公式氏名を取得した後に国連リストを照会するため、`world_api_onu_document`（標準料金 **$0.30**、`dynamic_query_premium` として記録）で課金されます。
- **リスト障害時:** 公式リストの取得・解析に失敗した場合、**HTTP 409（`data_source_unavailable_try_again`）** を返し、**課金は $0**（クレジット消費なし）です。

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

## API リファレンス

### ユースケース

- **国際的なコンプライアンス:** オンボーディングや取引前に、個人および法人を国連制裁に対して検証します。
- **リスク評価:** 制裁対象者と関わることによる金融・レピュテーションリスクを軽減します。
- **規制プログラム:** 銀行・金融・保険における KYC/AML 要件を支援します。

### 注意事項

- **国連制裁の検証**: 個人および法人を対象とします。
- **構造化されたレスポンス**: 統合に適しており、上記のとおり JavaScript、Python、PHP、Swift のサンプルをサポートします。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
