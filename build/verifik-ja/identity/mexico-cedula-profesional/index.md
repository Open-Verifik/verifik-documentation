# メキシコ — 専門免許

> CURP、免許番号、または氏名で、公式の専門免許登録からメキシコの専門免許を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/mexico-cedula-profesional/

公式の専門免許登録で、対象者が専門免許（cédula profesional）を保有していることを確認します。これは資格の検証であり、本人確認そのものではありません。

**書類**または**氏名**のいずれかを送信します。

- **CURP**（推奨）。その CURP に紐づく免許を登録から先に確認します。
- **免許番号。** cédula 番号との完全一致です。
- **氏名。** 名と二つの姓に対する、アクセントを区別しない完全一致です。

一人が複数の免許を持てるため、`cedulas` は配列です。CURP 保有者の身分記録は [メキシコ市民（CURP）](/verifik-ja/identity/mexico) を参照してください。有権者証は [INE 検証](/verifik-ja/identity/mexico-ine) を参照してください。保健分野の免許のみが必要な場合は [医療従事者の免許](/verifik-ja/identity/mexico-health-worker) を参照してください。

## API reference

### Endpoint

```
https://api.verifik.co/v2/mx/cedula-profesional
```

一致すると、`fullName`、`matchMethod`、`ambiguous`、および `licenseNumber`、`title`、`profession`、`institution`、`registrationYear` を含む `cedulas[]` を返します。

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

`documentType` と `documentNumber`、または `firstName` と `lastName` を送信します。二つの方式を混ぜないでください。

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | 書類モード | `CURP` または `CEDULA`（大文字小文字を区別しません）。 | `CURP` |
| `documentNumber` | string | `documentType` と併用 | 17〜18文字の CURP（自動的に大文字化）または免許番号。 | `LOPE900501HDFGRN01` |
| `firstName` | string | 氏名モード | 名。2〜80文字。 | `ANA` |
| `lastName` | string | 氏名モード | 二つの姓。父姓を先に。2〜80文字。 | `LOPEZ RUIZ` |

### How matching works

- **CURP。** その CURP に紐づく免許を先に返します（`matchMethod: "curp"`）。直接紐づく免許がない場合、Verifik は CURP 保有者の公式氏名を解決し、完全な氏名が一致する行を検索します。この段階に追加料金はありません（`matchMethod: "curp_to_name"`、`matchNote` 付き）。同じ CURP を持つ行が優先されます。そうでなければ、CURP がなく氏名が完全一致する行を返します。
- **`ambiguous: true`** は、それらの行が複数の機関と登録年のグループにまたがるため、同名異人の可能性があることを意味します。行を確認するか、免許番号を尋ねてください。
- **CEDULA。** 免許番号の完全一致です（`matchMethod: "license"`）。
- **氏名。** アクセントと大文字小文字を区別しない完全な氏名の一致です（`matchMethod: "name"`）。`ambiguous` は同じ機関／年の規則を使います。CURP を優先してください。

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/cedula-profesional", {
  params: {
    documentType: "CURP",
    documentNumber: "LOPE900501HDFGRN01",
  },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/cedula-profesional"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CURP", "documentNumber": "LOPE900501HDFGRN01"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

氏名モードでは `firstName=ANA` と `lastName=LOPEZ RUIZ` を使い、`documentType` と `documentNumber` は省略します。

### Response

#### 200 (CURP)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": ["ANA", "LOPEZ", "RUIZ"],
    "cedulas": [
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      },
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "20050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA EN DERECHO",
        "registrationYear": 2019,
        "title": "LICENCIATURA EN DERECHO"
      }
    ],
    "curp": "LOPE900501HDFGRN01",
    "documentNumber": "LOPE900501HDFGRN01",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp",
    "matchNote": null
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (name fallback)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": ["ANA", "LOPEZ", "RUIZ"],
    "cedulas": [
      {
        "curp": null,
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10000031",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      }
    ],
    "curp": "LOPE000003MDFRRN03",
    "documentNumber": "LOPE000003MDFRRN03",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp_to_name",
    "matchNote": "Matched by name after CURP resolution; the registry had no direct CURP hit."
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType and documentNumber, or firstName and lastName, are required"
}
```

#### 409 (unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- 有効な CURP でも保有者に免許がなければ **404** を返します。サンドボックスでも同様です。空の `cedulas` 配列は成功応答ではありません。
- `ambiguous: true` は、行が複数の機関と登録年にまたがることを意味します。行を確認するか、免許番号で照会してください。
- 結果は最大7日間キャッシュされるため、同じ照会は速く返ります。
- サンドボックスの人物は `ANA LOPEZ RUIZ` です。`LOPE900501HDFGRN01` を含め、下記のトリガー以外の CURP は免許2件の直接一致を返します。
- `000003` を含む CURP（例: `LOPE000003MDFRRN03`）は `matchMethod: "curp_to_name"` と `cedulas[].curp: null` を返します。これは CURP を氏名へ切り替える場合です。
- `000002` を含む CURP（例: `LOPE000002MDFRRN02`）は **404** を返します（有効な CURP、免許なし）。
- CURP `LOPE900404HDFNTF01`、免許 `90040401`、または `lastName=NOTFOUND` は **404** を返します。
- `documentType=CEDULA` かつ `documentNumber=10000001` は法学の免許1件を返します。`firstName=ANA` かつ `lastName=AMBIGUA` は `ambiguous: true` を返します。
- 17文字未満または18文字を超える CURP、あるいは無効な `documentType` は **409** `MissingParameter` を返します。
- 登録に到達できない場合、応答は **409** `Endpoint_out_of_service` です。後でもう一度試してください。
- 関連: [メキシコ市民（CURP）](/verifik-ja/identity/mexico)、[INE 検証](/verifik-ja/identity/mexico-ine)、[医療従事者の免許](/verifik-ja/identity/mexico-health-worker)、[学業証明書（folio）](/verifik-ja/identity/mexico-siged-certificado)。
