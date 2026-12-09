# SIMIT — 決議

> SIMIT 交通違反決議照会サービス。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-resolutions/
### エンドポイント

```
https://api.verifik.co/v2/co/simit/resoluciones
```

SIMIT 決議サービスは、コロンビアの特定の個人または法人に対する交通違反決議の詳細情報を提供します。本サービスは、違反者の氏名、決議のステータス、決議日、未払額などのデータを返します。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `documentType` | string | はい | 文書タイプ。許可される値: `CC`, `PA`, `CE`, `TI`, `RC`。                              |
| `documentNumber` | string | はい | 照会する文書番号。スペースやドットを含めずに入力してください。                          |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/resoluciones", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/simit/resoluciones"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 4:09 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### 注意事項

- SIMIT の決議は、交通違反に関する正式な決定です。
- ステータス "Pendiente de pago" は、決議の支払が未払いであることを示します。
- 決議番号は、特定の行政決定を追跡するために使用されます。
- 金額はコロンビアペソ（COP）で表示されます。
