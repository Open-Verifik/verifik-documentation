# チリ — 医療従事者・医療専門職の確認（SIS / RNPI）

> チリの医師、外科医、歯科医師、看護師、助産師、医療技術者、専門医を、公式の全国個人医療提供者登録簿（RNPI / Superintendencia de Salud）と照合し、RUT または氏名で確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

チリの医師、外科医、歯科医師、看護師、助産師、医療技術者、専門医を、公式の全国個人医療提供者登録簿（RNPI）と照合し、RUT または氏名で確認します。エイリアス GET /v2/cl/medical-professional でも利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | チリの RUT 番号（例: 4738039-1 または 12443604-4）。fullName を省略する場合は必須です。 |
| `documentNumber` | `string` | Conditional | — | rut のエイリアス。 Example: `4738039-1`. |
| `documentType` | `string` | No | — | 書類の種類: RUT（デフォルト）。 |
| `fullName` | `string` | Conditional | — | 医療専門職の氏名（3 文字以上）。RUT を省略する場合は必須です。 |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Either rut (documentNumber) or fullName is required."
}
```

チリ共和国の医療専門職と個人医療提供者を、**RUT（`documentNumber` または `rut`）**または**氏名（`fullName`）**で検証・確認します。

このサービスは、**Superintendencia de Salud (SIS)** が管理する公式の **Registro Nacional de Prestadores Individuales de Salud (RNPI)** を照会し、医学学位、認定専門分野、発行機関、専門職登録状況について認証された確認結果を提供します。

- **認定された医療職:** 医師、外科医（*médico cirujano*）、歯科医師（*cirujano dentista*）、看護師、助産師、医療技術者、理学療法士を検証します。
- **認定医療専門分野:** CONACEM または認定大学が認証した専門分野とサブスペシャルティを確認します。
- **公的なコンプライアンス:** クリニック、遠隔医療プラットフォーム、医療保険者（FONASA / ISAPRE）、薬局が医療提供者の資格を確認するうえで欠かせません。

---

## API リファレンス

### 注意事項

- `rut` / `documentNumber` または `fullName` のいずれかを使用します。
- RUT 番号は、ドットとハイフンの有無にかかわらず指定できます（例: `4.738.039-1` または `4738039-1`）。
- サンドボックスモードのテスト用 RUT には、`4738039-1`（Médico Cirujano - Cirugía General）と `12443604-4`（Médico Cirujano - Traumatología）があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/cl/health-worker
```

- クエリパラメータ: `rut`、`documentNumber`、`documentType`、`fullName`
