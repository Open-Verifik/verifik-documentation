# ペルー — アレキパ SETARE タクシー許可

> GET /v2/pe/vehiculo/setare-arequipa によりペルー・アレキパで有効な SETARE タクシー運行許可を保有しているか確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/setare-arequipa/

### エンドポイント

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

ペルー・アレキパの公式自治体記録に基づき、車両ナンバー（**`plate`**）から **SETARE** タクシー運行許可の有無を確認し、`hasActivePermit`、`latestPermit`、`permits` を返します。

### ヘッダー (Headers)

| 名前          | 値                 |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメータ

| 名前    | 型     | 必須     | 説明                                                       | 例       |
| ------- | ------ | -------- | ---------------------------------------------------------- | -------- |
| `plate` | string | **はい** | 照会する車両ナンバー（スペース・ハイフンなしの6桁英数字、例: `V3D236`）。 | `V3D236` |

### リクエスト (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/vehiculo/setare-arequipa', {
  params: { plate: 'V3D236' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <あなたのトークン>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <あなたのトークン>"}
conn.request("GET", "/v2/pe/vehiculo/setare-arequipa?plate=V3D236", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### レスポンス (Response)

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### 備考

- `plate` はスペースやハイフンを含まない6桁の英数字で指定してください。
- **サンドボックスモード**では、`ABC10001` が有効な許可（`Vigente`）、`ABC10002` が失効した許可（`Vencido`）を返します。
