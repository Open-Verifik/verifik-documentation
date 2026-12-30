# アルゼンチン — 医療従事者・医療専門職の確認（SISA / REFEPS）

> 連邦医療専門職登録簿（REFEPS / SISA / Ministerio de Salud）を通じて、国および州の管轄にわたるアルゼンチンの医師、歯科医師、心理士、看護師、医療専門職を検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

連邦医療専門職登録簿（REFEPS / SISA）を通じて、国および州の管轄にわたるアルゼンチンの医師、歯科医師、心理士、看護師、医療専門職を検証します。エイリアス GET /v2/ar/cedula/medico-profesional でも利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | アルゼンチンの DNI（例: 20123456 または 28456789）。fullName を省略する場合は必須です。 |
| `documentType` | `string` | No | — | 書類の種類: DNI（デフォルト）。 |
| `fullName` | `string` | Conditional | — | 医療専門職の氏名。DNI を省略する場合は必須です。 |
| `matricula` | `string` | No | — | 州または国の専門職免許番号（任意のフィルター）。 |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "20123456",
    "fullName": "ANDREA GOMEZ",
    "profession": "MÉDICO",
    "specialty": "CARDIOLOGÍA",
    "jurisdiction": "BUENOS AIRES",
    "licenseNumber": "142857",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "documentNumber": "20123456",
        "fullName": "ANDREA GOMEZ",
        "profession": "MÉDICO",
        "specialty": "CARDIOLOGÍA",
        "licenseNumber": "142857",
        "licenseType": "PROVINCIAL",
        "jurisdiction": "BUENOS AIRES",
        "status": "HABILITADO",
        "source": "SISA - Registro Federal de Profesionales de la Salud (REFEPS)"
      }
    ],
    "checkedSources": [
      "SISA_REFEPS_ARGENTINA",
      "MINISTERIO_SALUD_ARGENTINA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber (DNI) or fullName is required."
}
```

アルゼンチン共和国全域の医療専門職と医療従事者を、**DNI（`documentNumber`）**または**氏名（`fullName`）**で検証・確認します。専門職免許番号（**`matricula`**）も任意で指定できます。

このサービスは、**Ministerio de Salud de la Nación (MSAL)** の **Sistema de Información Sanitaria Argentino (SISA)** に統合された公式の **Registro Federal de Profesionales de la Salud (REFEPS)** を照会し、専門職免許番号、学位、専門分野、州の保健当局、認可状況を確認します。

- **国と州の両方が対象:** 23 州とブエノスアイレス自治市（CABA）の記録を統合しています。
- **幅広い医療分野:** 医師（*médicos*）、歯科医師（*odontólogos*）、心理士、看護師、薬剤師、生化学者を検証します。
- **認定専門分野:** 州の専門職団体と国の省庁に登録された医療・臨床の専門分野を確認します。

---

## API リファレンス

### 注意事項

- `documentNumber`（DNI）または `fullName` のいずれかを使用します。
- `matricula` を `documentNumber` または `fullName` と併せて指定すると、州の登録を絞り込めます。
- サンドボックスモードのテスト用 DNI には、`20123456`（Médico - Cardiología）と `28456789`（Médico - Pediatría）があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/ar/health-worker
```

- クエリパラメータ: `documentNumber`、`documentType`、`fullName`、`matricula`
