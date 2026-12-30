# パナマ — 医療従事者・医療専門職の確認（MINSA / Consejo Técnico de Salud）

> パナマの医師、専門医、歯科医師、看護師、薬剤師、医療技術者を、Cédula または氏名により、保健省（MINSA）の公式の職員・医療専門職登録簿と照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/panama-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/health-worker`

パナマの医師、専門医、歯科医師、看護師、薬剤師、医療技術者を、Cédula または氏名により、保健省（MINSA）の公式登録簿と照合します。エイリアス GET /v2/pa/medical-professional でも利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | パナマの Cédula（例: 8-224-2444 または 8-0224-02444）。fullName を省略する場合は必須です。 |
| `documentNumber` | `string` | Conditional | — | cedula のエイリアス。標準の書類番号パラメータです。 Example: `8-224-2444`. |
| `documentType` | `string` | No | — | 書類の種類: CEDULA（デフォルト）または CCPA。 |
| `fullName` | `string` | Conditional | — | 医療専門職の氏名（3 文字以上）。書類番号を省略する場合は必須です。 |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "documentType": "CEDULA"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "cedula": "8-224-2444",
    "cedulaPadded": "8-0224-02444",
    "documentType": "CEDULA",
    "documentNumber": "8-224-2444",
    "fullName": "LOURDES N SUAREZ",
    "position": "MEDICO ESPECIALISTA I",
    "professionCategory": "MÉDICO ESPECIALISTA",
    "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
    "startDate": "14-01-1993",
    "contractStatus": "PERMANENTE",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "cedula": "8-224-2444",
        "cedulaPadded": "8-0224-02444",
        "fullName": "LOURDES N SUAREZ",
        "position": "MEDICO ESPECIALISTA I",
        "professionCategory": "MÉDICO ESPECIALISTA",
        "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
        "employeeNumber": "42080",
        "startDate": "14-01-1993",
        "contractStatus": "PERMANENTE",
        "status": "ACTIVO",
        "source": "Ministerio de Salud de Panamá (MINSA) - Registro Oficial de Personal de Salud"
      }
    ],
    "checkedSources": [
      "MINSA_PANAMA_REGISTRO_PERSONAL_SALUD",
      "CONSEJO_TECNICO_SALUD_PANAMA"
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
  "message": "Either cedula (documentNumber) or fullName is required."
}
```

パナマの医師、専門医、歯科医師、看護師、薬剤師、医療技術者の登録情報を検証・取得します。**Cédula（`documentNumber` または `cedula`）**または**氏名（`fullName`）**で照会できます。

保健省（*Ministerio de Salud — MINSA*）と保健技術評議会（*Consejo Técnico de Salud*）が管理する公式登録簿を照会し、専門職としての資格状況、区分、役職、所属機関、開始日を返します。

- **全国対応:** パナマ共和国全域の公的医療機関、医療従事者、免許を持つ専門職を対象としています。
- **複数職種の識別:** 一般医、専門医、歯科医師、登録看護師、薬局スタッフを識別します。
- **本人情報の整合性:** パナマの Cédula の公式形式（標準の `X-XXX-XXXX` とゼロ埋めの `X-XXXX-XXXXX`）を検証します。

---

## API リファレンス

### 注意事項

- 照会ごとに `cedula` / `documentNumber` または `fullName` のいずれかを使用します。
- パナマの cédula 番号は、ハイフン付き（`8-224-2444`）、ゼロ埋め（`8-0224-02444`）、数字のみのいずれの形式でも受け付けます。
- サンドボックスモード（`isSandbox`）では、テスト用 cédula `8-224-2444`（Médico Especialista）または `8-222-1461`（Odontólogo）を使用します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/pa/health-worker
```

- クエリパラメータ: `cedula`、`documentNumber`、`documentType`、`fullName`
