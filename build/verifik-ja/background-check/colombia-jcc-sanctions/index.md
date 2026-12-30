# コロンビア — Junta Central de Contadores（JCC）の懲戒処分

> コロンビアの公認会計士および監査法人の懲戒処分、業務停止、資格取消を、JCC の公式登録簿で確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*エイリアスルート:* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 照会する書類番号（5～15 桁、ピリオドやハイフンなし）。例: 14322443 または 900123456。 |
| `documentType` | `string` | No | — | 書類の種類: CC（デフォルト）、CE、NIT。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "14322443"
}
```

### Sample Responses

#### 200 (Sanctions Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "CARLOS ARTURO VALENCIA",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "CARLOS ARTURO VALENCIA",
        "documentNumber": "14322443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Sanctions)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Junta Central de Contadores（JCC）** は、Ley 43 de 1990 および Decreto 1955 de 2010 に基づく、コロンビアの会計専門職の公式な懲戒審判所かつ規制機関です。

Verifik は公式登録簿と直接連携し、公認会計士個人（*Contador Público*）や会計事務所（*Sociedad de Contadores Públicos*）に、現在または過去の懲戒処分、業務停止、専門職登録証（*Tarjeta Profesional*）の取消があるかを確認します。

---

## API リファレンス

### ユースケース

- **取引先・監査人のオンボーディング:** 外部監査チーム、法定監査人（*Revisores Fiscales*）、会計アドバイザーに職業上の問題がないことを確認します。
- **企業コンプライアンスと SOX:** 署名する会計士がコロンビア法のもとで財務諸表を証明する法的資格を持つことを確認し、財務報告リスクを軽減します。
- **調達・入札:** 公共・民間の入札でコンサルティング会社や会計事務所と契約する際に、法的要件を満たします。

---

## サンドボックスでのテスト

サンドボックス環境では、結果が固定された次のテスト用識別子を使用してください。

| 書類番号 | 型 | 期待される結果 |
| :--- | :--- | :--- |
| `14322443` | `CC` | 制裁対象の会計士プロファイル（`hasSanctions: true`、有効な業務停止決議 `T-018-2026`）。 |
| `75086330` | `CC` | 制裁対象の会計士プロファイル（`hasSanctions: true`、3 か月の業務停止）。 |
| `12345678` | `CC` | 制裁なしの記録（`hasSanctions: false`、`totalSanctions: 0`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/jcc
```

- クエリパラメータ: `documentNumber`、`documentType`
