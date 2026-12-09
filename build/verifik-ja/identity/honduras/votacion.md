# Honduras - 投票所

> DNIHNでホンジュラス公式選挙登録（Donde Me Toca Votar）を照会。投票所、JRV、投票資格、居住地情報を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/honduras/votacion/

Verifikは **Donde Me Toca Votar** 国家選挙照会登録を **DNIHN**（**13桁**の身分番号）で照会します。**選挙検証**、**有権者オンボーディング**、**コンプライアンス**のワークフローでホンジュラス選挙データが許可される場合に使用してください。

ソースが提供する場合、選挙場所の詳細を返します:

- **`documentType`** — 許可値: **DNIHN**
- **`documentNumber`** — ホンジュラス身分証番号（**13**桁）
- **`fullName`** — 選挙登録の氏名
- **`gender`** — ソースが提供する場合の性別
- **`department`**, **`municipality`**, **`electoralSector`** — 居住地と選挙区
- **`pollingPlace`**, **`pollingTable`**（JRV）, **`lineNumber`** — 投票所の詳細
- **`enabled`** — 投票が可能かどうか
- **`fullAddress`** — 整形された投票所住所
- **オプションフィールド** — ソースに含まれる場合 `latitude`, `longitude`
- Verifik **署名**付きレスポンス

### Endpoint

```
GET v2/hn/votacion
```

**`documentType`** `DNIHN` と **13桁**の **`documentNumber`** で国家登録を照会します。成功レスポンスには **KYC**、**選挙検証**、**コンプライアンス**向けの投票所、JRV（テーブル）、県、市、投票資格が含まれます。

### Headers

| Header | Value | Description |
| --- | --- | --- |
| Accept | application/json | レスポンス形式 |
| Authorization | Bearer \<token\> | Verifik JWT |

### Parameters

| Field | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| documentType | String | Yes | 書類タイプ。許可値: `DNIHN`. | `DNIHN` |
| documentNumber | String | Yes | ホンジュラス身分証番号（**13**桁）. | `0501199705651` |

### Request

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/hn/votacion", {
  params: {
    documentType: "DNIHN",
    documentNumber: "0501199705651",
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/hn/votacion"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "DNIHN", "documentNumber": "0501199705651"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "documentType": "DNIHN",
    "documentNumber": "0501199705651",
    "fullName": "CHRISTOPHER ALEXANDER RUBIO ROMERO",
    "gender": "MASCULINO",
    "department": "ESPAÑA",
    "municipality": "MADRID",
    "electoralSector": "MADRID",
    "pollingPlace": "CONSULADO DE MADRID EN ESPAÑA",
    "pollingTable": "12",
    "lineNumber": "42",
    "enabled": true,
    "fullAddress": "CONSULADO DE MADRID EN ESPAÑA, MADRID, ESPAÑA, Honduras"
  },
  "signature": {
    "dateTime": "July 9, 2026 5:00 PM",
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
  "message": "missing documentNumber\n"
}
```

### Notes

- **`documentType`** は **`DNIHN`**、**`documentNumber`** は **13**桁の数字である必要があります。
- **本番の例 ID:** `0501199705651`, `0828200300064`, `0801198000420`, `0801198000427`, `0801198000428`, `0801197302222`, `0801198000421`.
- **サンドボックスモード:** 安定プロフィールには **`0000010000001`**〜**`0000010000010`** のテストIDを使用。**`0000090040401`** は **404** を返します。
- **ソース制限:** 選挙登録がリクエストを制限する場合、Verifikは **409** `Endpoint_out_of_service` を返すことがあります（一時的；後で再試行）。
- レスポンスは **機微な個人データ** として扱い、適用されるプライバシー法を遵守してください。
- 関連: [ホンジュラス市民身元照会](/identity/honduras).
