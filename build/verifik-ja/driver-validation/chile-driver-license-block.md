# 🇨🇱 チリ — 運転免許停止・失効登録簿

> Canonical docs: https://docs.verifik.co/verifik-ja/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "チリ運転免許停止・ブロック検証 | Registro Civil | Verifik API",
	description:
		"チリRegistro Civilを通じて全国規模で運転免許のブロック状態を確認します。名義人氏名、ブロックの有無、理由、命令日を取得できます。",
	articleSection: "API ドキュメント",
	keywords: "チリ 運転免許 ブロック, Registro Civil, bloqueo licencia conducir, Verifik API, フリートコンプライアンス",
	about: {
		"@type": "Thing",
		name: "運転免許ブロック検証 API"}};

# 🇨🇱 チリ — 運転免許停止・失効登録簿

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

RUNを指定してチリRegistro Civilの全国運転免許ブロック・停止登録簿を照会します。免許停止の有無、名義人氏名、ブロック詳細を確認し、フリート管理およびKYCコンプライアンスに役立ちます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | チェックディジット（DV）を含むチリのRUN番号。ドットやハイフンは省略可能です（18.347.440-5 または 18347440-5）。正しいチェックディジットを指定してください。 |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (停止・ブロックなし)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (ブロックあり)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (見つかりません)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (チェックディジット不正)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (チェックディジット必須)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

**Servicio de Registro Civil e Identificación**の全国運転免許ブロック・停止登録簿をRUN番号で照会します。

特定の自治体（コムーナ）のみを対象とする地方自治体ポータルとは異なり、本エンドポイントは裁判所や行政機関が発令した運転免許停止・ブロック情報を**チリ全国規模**でカバーします。

## 主な機能

- **全国登録簿データ**: チリRegistro Civil e Identificaciónの公式データを提供。
- **即時ステータス確認**: `hasBlock: true/false` による停止状態の即時判定。
- **名義人氏名照合**: 運転資格に登録されている正式氏名を返却。
- **停止命令メタデータ**: 裁判所命令日、停止種別、事由を網羅。
- **チェックディジット保護**: 事前のモジュロ11検証により誤入力を検知し、クレジット浪費を防止。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Query params: `documentNumber`
