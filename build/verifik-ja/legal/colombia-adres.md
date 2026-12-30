# コロンビア — ADRES（BDUA 加入状況）

> GET /v2/co/adres で、コロンビアの ADRES / BDUA の健康保険加入状況を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

このエンドポイントは GET 専用です（クエリパラメータ）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PE、PEP、PPT のいずれか。 |
| `documentNumber` | `string` | Yes | — | スペースや記号を含まない書類番号。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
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
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

Verifik は、**`documentType`** と **`documentNumber`** を使って **ADRES**（*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*）/ **BDUA** の加入状況を照会します。

ADRES/BDUA の **EPS 加入状況**、**制度区分**、**ステータス**が必要な場合に使用します。より広範な RUAF/SISPRO の社会保障データ（EPS、ARL、年金、cajas、cesantías）を返し、書類の発行日 **`date`** が必要な [`GET /v2/co/afiliaciones`](/verifik-ja/legal/verify-colombian-affiliations) とは**異なります**。

## この API が返す内容

- **本人情報**フィールド（存在する場合: `firstName`、`lastName`、`fullName`、`arrayName`、書類の種類・番号）
- ソースから返された場合の**所在地**（`department`、`municipality`）
- **`affiliations`** — `status`、`entity`（EPS）、`regime`、`effectiveDate`、`endDate`、`affiliationType` を含む加入行の配列
- **署名付き**の Verifik レスポンス

## 注意事項

- ソースによっては、**`affiliations`** が空の場合や、無効な過去の行を含む場合があります。
- レスポンスは**機微な個人・健康データ**として扱い、コロンビアのプライバシー規則を遵守してください。
- 複数ブロックの RUAF/SISPRO 製品（EPS + ARL + 年金 + …）が必要な場合は、代わりに [`GET /v2/co/afiliaciones`](/verifik-ja/legal/verify-colombian-affiliations) を使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/adres
```

- クエリパラメータ: `documentType`、`documentNumber`
