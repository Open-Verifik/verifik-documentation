# 🇨🇴 ボゴタ - タクシー（管理カード）

> 管理カード番号でボゴタのタクシー運転者および運行カード情報を取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/bogota-taxi-drivers-by-control-card/
### エンドポイント

```
https://api.verifik.co/v2/co/bogota/taxi-drivers/card/{controlCardNumber}
```

管理カード番号を指定して、ボゴタのタクシー運転者および運行カードの詳細を返します。

### ヘッダー

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `controlCardNumber` | string | Yes | 照会する管理カード番号。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/bogota/taxi-drivers/card/3002873", {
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

url = "https://api.verifik.co/v2/co/bogota/taxi-drivers/card/3002873"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "arl": "POSITIVA COMPAÑÍA DE SEGUROS",
    "bloodType": "O+",
    "companyName": "TAX EXPRESS S.A.",
    "companyNit": "8001749098",
    "controlCardNumber": "3002873",
    "controlCardStatus": "0",
    "driverDTO": {
      "bloodGroup": null,
      "foto": null,
      "person": {
        "address": null,
        "birthDate": null,
        "cellPhone": null,
        "documentIssueDate": null,
        "firstName": "ADINAEL",
        "identificationNumber": "1232891942",
        "identificationType": null,
        "identificationTypeDesc": null,
        "lastName": "SANCHEZ  MELO"
      },
      "photoUri": null,
      "rhFactor": null
    },
    "effectiveDate": "05-04-2026",
    "eps": "SANITAS",
    "fixedPhoneType": false,
    "foto": "",
    "issueDate": "06-03-2026",
    "operationCardExpirationDate": "19-02-2027",
    "operationCardNumber": "2148724",
    "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
    "plate": "LSZ913",
    "qualityFactor": false,
    "rtmExpirationDate": "18-04-2026",
    "rtmNumber": "1",
    "soatExpirationDate": "16-04-2026",
    "soatNumber": "408004743304000",
    "validityDate": "16-04-2026"
  },
  "signature": {
    "dateTime": "March 25, 2026 12:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FYG0N"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No_result_found_for_the_indicated_control_card"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing controlCardNumber\n"
}
```
