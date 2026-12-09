# SIMIT — 分割払い合意

> SIMIT 交通違反に関する分割払い合意の照会サービス。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-agreements/
### エンドポイント

```
https://api.verifik.co/v2/co/simit/acuerdos
```

SIMIT 分割払い合意サービスは、コロンビアの SIMIT システムにおける交通違反に関連する分割払い合意を効率的に取得する手段を提供します。必要な情報を指定してサービスを照会することで、違反者の詳細、決議番号、未払額などを含む包括的な情報を取得できます。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `documentType` | string | はい | 文書タイプ。許可される値: `CC`, `PA`, `CE`, `TI`, `RC`。                                |
| `documentNumber` | string | はい | 照会する文書番号。スペースやドットを含めずに入力してください。                          |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/acuerdos", {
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

url = "https://api.verifik.co/v2/co/simit/acuerdos"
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
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 12:11 PM"}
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

- SIMIT の合意により、違反者は交通違反金を分割で支払うことができます。
- ステータス "Acuerdo de pago" は、有効な分割払い合意があることを示します。
- `permitePago: "N"` は、現時点で支払が許可されていないことを示します。
- 金額はコロンビアペソ（COP）で表示されます。
- 決議番号は特定の合意を追跡するために使用されます。
