# コロンビア — 訴訟前調停と個人の支払不能

> 書類番号で、コロンビアの訴訟前調停の記録と個人倒産の申立てを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-sicaac-cases/

Verifik は、コロンビアの法定紛争解決と個人倒産に関する公式登録簿への直接アクセスを提供します。コロンビア法（Ley 640 および Ley 2220）では、民事・商事・労働訴訟を裁判所に提起する前に、裁判外調停が法的な必須要件（*requisito de procedibilidad*）とされています。

この API は**不正防止のための早期警告シグナル**を提供し、商事紛争や倒産の申立てを、裁判所の記録（Rama Judicial）や信用情報機関に現れる **60～120 日前**に検出します。

---

## 1. 訴訟前調停案件

### エンドポイント

```http
GET https://api.verifik.co/v2/co/sicaac/cases
```

*エイリアスルート:* `GET https://api.verifik.co/v2/co/legal/prelitigation`

### ヘッダー

| 名前          | 値              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 認可 | `Bearer <token>`   |

### クエリパラメータ

| パラメータ | 型 | 必須 | 説明 |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | 書類の種類: `CC`（デフォルト）、`CE`、`TI`、`RC`、`PAS`、`NIT`、`NIE`、`PPT`。 |
| `documentNumber` | string | **はい** | 書類番号（例: `75086330` または `900123456`）。 |

### レスポンスの例

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "CONCILIACION",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "asConvocado": 1,
      "asConvocante": 0,
      "riskLevel": "HIGH"
    },
    "cases": [
      {
        "caseType": "CONCILIACION",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "CONVOCADO",
        "filingDate": "2016-06-17",
        "isInsolvencyCenter": true
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 2. 個人の支払不能登録簿（*Persona Natural No Comerciante*）

個人が、コロンビア一般訴訟法典第 IV 編（Ley 1564 / Ley 2220）に基づく倒産の再建または清算を申し立てているかどうかを確認します。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/sicaac/insolvency
```

*エイリアスルート:* `GET https://api.verifik.co/v2/co/legal/insolvency`

### レスポンスの例

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "INSOLVENCIA",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "insolvencyStatus": "EN_TRAMITE",
      "riskLevel": "CRITICAL"
    },
    "cases": [
      {
        "caseType": "INSOLVENCIA_PERSONA_NATURAL",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "DEUDOR",
        "filingDate": "2016-06-17",
        "status": "EN_TRAMITE"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## サンドボックスでのテスト

サンドボックスモードでは、結果が固定された次のモックプロファイルでテストできます。

| 書類番号 | 型 | 期待される動作 |
| :--- | :--- | :--- |
| `75086330` | `CC` | `CONVOCADO` として係争中の記録（高リスク）/ 進行中の支払不能（重大）。 |
| `10254228` | `CC` | `CONVOCANTE` としての調停記録（低リスク）。 |
| `900123456` | `NIT` | 企業の商事調停案件（中リスク）。 |
| `12345678` | `CC` | 該当記録なし（`hasRecords: false`、`totalCases: 0`）。 |
