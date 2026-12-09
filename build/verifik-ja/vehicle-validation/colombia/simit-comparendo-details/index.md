# 🇨🇴 SIMIT - 違反切符詳細

> GET /v2/co/simit/comparendo で単一 comparendo の詳細を取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-comparendo-details/
### エンドポイント

```
https://api.verifik.co/v2/co/simit/comparendo
```

書類・comparendo 番号・交通機関 ID を指定すると、**単一の SIMIT comparendo 詳細**を返します。**一覧**は [SIMIT - 違反切符](/vehicle-validation/colombia/simit-fines)（`GET /v2/co/simit/comparendos`）を使用してください。

### ヘッダー

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | `CC`、`CE`、`PA`、`PPT`、`NIT`、`RC`、`TI`。 |
| `documentNumber` | string | Yes | スペースなしの書類番号。 |
| `numeroComparendo` | string | Yes | SIMIT comparendo 番号。 |
| `idOrganismoTransito` | string | Yes | 交通機関 ID。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/comparendo", {
  params: {
    documentType: "CC",
    documentNumber: "10000001",
    numeroComparendo: "2561200100010000000001",
    idOrganismoTransito: "25612100",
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
import os, requests

url = "https://api.verifik.co/v2/co/simit/comparendo"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {
    "documentType": "CC",
    "documentNumber": "10000001",
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 備考

- **一覧**：[SIMIT - 違反切符](/vehicle-validation/colombia/simit-fines)。
- Sandbox：CC `10000001`–`10000010`；`90040401` → 404。
