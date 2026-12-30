# 警察 RNMC プレミアム

> CC 専用の Policía RNMC 照会です。書類番号を送信すると、Verifik が発行日を取得します。料金は 1.20 クレジットです。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

CC 専用の Policía RNMC 照会です。書類番号を送信すると、Verifik が発行日を取得します。料金は 1.20 クレジットです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC である必要があります。 |
| `documentNumber` | `string` | Yes | — | 市民証（cédula）の番号。スペースやピリオドなし。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

[警察 RNMC](/verifik-ja/background-check/colombia-police-compliance-corrective-measures) と同じ是正措置の結果が得られます。コロンビアの市民証番号を送信すると、Verifik が発行日を取得します。`date` は送信しません。

## どちらの照会を使うか

| | RNMC 標準 | RNMC プレミアム |
| --- | --- | --- |
| エンドポイント | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| クレジット | **0.30** | **1.20** |
| 書類の種類 | `CC`, `CE`, `PPT`, `PA` | `CC` のみ |
| 発行日 | `date`（`DD/MM/YYYY`）を送信 | 入力項目ではありません。Verifik が取得します |
| 結果 | 未処理の是正措置 | 同じフィールド |

発行日がすでにわかっている場合、または書類が `CE`、`PPT`、`PA` の場合は、標準の照会を使用してください。`CC` 番号しかなく、Verifik に発行日を取得させたい場合は、プレミアムを使用します。この追加の取得処理が含まれるため、プレミアムの方が高くなります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- クエリパラメータ: `documentType`、`documentNumber`
