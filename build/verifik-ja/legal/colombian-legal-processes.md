# 🇨🇴 コロンビア — 司法手続き

> 文書または当事者名でコロンビアの裁判手続き一覧を照会し、裁判所と進行状況の任意フィルターを使えます。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Rama Judicial の事件は documentType + documentNumber、または name + personType のいずれか一方で検索します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC または NIT。documentNumber とセットで必須です。 |
| `documentNumber` | `string` | Conditional | — | 文書番号または NIT。documentType とセットで必須です。 Example: `10000001`. |
| `name` | `string` | Conditional | — | 当事者名。3 文字以上。personType とセットで必須です。文書グループと同時に送らないでください。 Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | 自然人は nat、法人は jur。name とセットで必須です。 |
| `courtCode` | `string` | No | — | 任意の裁判所コード。 Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true または false。true のとき係属中の事件のみ。 |
| `page` | `string` | No | — | 結果ページ。数字のみ。 Example: `1`. |
| `activeWithinDays` | `string` | No | — | 最終手続日がこの日数以内の事件だけを残します。 Example: `30`. |

documentType + documentNumber、または name + personType のどちらか一方を送ってください。任意フィルター: courtCode, onlyActive, page, activeWithinDays。

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

事件が見つかりました。

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 空

該当する事件はありません。一覧は空です。

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 パラメータ

パラメータの欠落、混在、または不正。

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 氏名照会

文書から当事者名を解決できませんでした。

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 範囲過大

氏名が裁判所検索の返却上限を超える件数に一致します。

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

このエンドポイントは個人または法人の裁判手続き一覧を返します。CC または NIT がある場合は文書グループを使います。当事者名が分かっている場合は名前グループを使います。返された `idProceso` または `llaveProceso` は[手続き詳細](/verifik-ja/legal/retrieve-details-of-a-legal-process-by-number)で続けて照会します。

本番照会が成功すると **$0.30** が課金されます。失敗または該当なしの照会は課金されません。

## 入力オプション

オプショングループは一方だけ送ってください。同じリクエストで両方を組み合わせないでください。

### オプション A: 文書

- `documentType`: `CC` または `NIT`
- `documentNumber`

### オプション B: 名前

- `name`（3 文字以上）
- `personType`: `nat` または `jur`

### 任意フィルター。どちらのオプションとも併用できます

- `courtCode`、`onlyActive`、`page`、`activeWithinDays`

### エンドポイント

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

成功した呼び出しは照会対象、事件一覧、ページ情報を返します。空の一覧でも HTTP 200 です。文書から氏名を解決できない場合、空一覧ではなく 409 `name_lookup_failed` を返します。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `documentType` | string | 条件付き | CC または NIT。documentNumber と併用。 | `CC` |
| `documentNumber` | string | 条件付き | オプション A の文書番号。 | `10000001` |
| `name` | string | 条件付き | オプション B の当事者名。3 文字以上。 | `Mateo Verifik` |
| `personType` | string | 条件付き | nat または jur。name とセットで必須。 | `nat` |
| `courtCode` | string | いいえ | 任意の裁判所フィルター。 | `110019999001` |
| `onlyActive` | string | いいえ | true または false。 | `true` |
| `page` | string | いいえ | ページ番号。 | `1` |
| `activeWithinDays` | string | いいえ | 最終手続の日数。 | `30` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 空

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 パラメータ

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 氏名照会

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 範囲過大

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 ソース

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 タイムアウト

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 クレジット

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## サンドボックス

サンドボックストークンは以下の固定応答を返し、クレジットを差し引きません。リクエスト検証は行われます。

| シナリオ | パラメータ | 結果 |
| --- | --- | --- |
| サンプル一覧 | `documentType=CC` と `documentNumber=10000001` | サンプル一覧付き 200 |
| 名前グループ | `name=Mateo Verifik` と `personType=nat` | サンプル 200 |
| グループなし | 両方省略 | 409 `MissingParameter` |

### メモ

- 入力グループは一方だけ送ってください。文書と名前を混ぜると 409 です。
- `documentType` は `CC` または `NIT` です。
- 一致がない場合は HTTP 200 で `list: []` です。
- [手続き詳細](/verifik-ja/legal/retrieve-details-of-a-legal-process-by-number) では `idProceso` を使います。
- 価格: 成功した本番照会ごとに $0.30。
