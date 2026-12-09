# 哥伦比亚 — 通过 Registraduría（SCCRC）查询公民

> 通过 GET /v2/co/cedula/registraduria（仅 Registraduría SCCRC）按证件号查询哥伦比亚出生民事登记记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-cedula-registraduria/

使用哥伦比亚 **cédula（CC）** 号码，从 **Registraduría Nacional del Estado Civil**（**SCCRC**）查询**出生民事登记**（*registro civil de nacimiento*）。

与[按证件查询公民](/identity-validation/colombia/colombian-citizen)（`/v2/co/cedula`）不同，此接口**仅使用 Registraduría**，不会尝试 Procuraduría 或 DIAN。

## 返回内容

- **`documentNumber`**、**`documentType`**
- **`firstName`**、**`lastName`**、**`fullName`**、**`arrayName`**
- **`sexo`**、**`serial`**
- **`oficina`** / **`expeditionPlace`**、**`fecha`** / **`dateOfBirth`**（如有）
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- **已签名**的 Verifik 响应

## API 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

也支持 **`POST`**。**`GET`** 使用下方 **query parameters**。

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentType` | string | yes | 必须为 **`CC`** | `CC` |
| `documentNumber` | string | yes | 哥伦比亚身份证号 | `1032386359` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/registraduria", {
	params: {
		documentType: "CC",
		documentNumber: "1032386359",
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

url = "https://api.verifik.co/v2/co/cedula/registraduria"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1032386359"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "1032386359",
		"firstName": "LILIA MANUELA",
		"lastName": "LESPORT FERNANDEZ",
		"fullName": "LILIA MANUELA LESPORT FERNANDEZ",
		"arrayName": ["LILIA", "MANUELA", "LESPORT", "FERNANDEZ"],
		"sexo": "FEMENINO",
		"serial": "0043721066",
		"oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"fecha": "29 DE DICIEMBRE DE 2009",
		"dateOfBirth": "29 DE DICIEMBRE DE 2009",
		"recordType": "REGISTRO CIVIL DE NACIMIENTO"
	},
	"signature": {
		"dateTime": "July 22, 2026 12:00 PM",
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
	"message": "missing documentNumber"
}
```

## 功能

- SCCRC **证件模式**查询（仅 CC）
- 不经过 Procuraduría、DIAN
- 单条记录响应
- **GET** 与 **POST** 共用同一处理逻辑

### 说明

- **`documentType`** 必须为 **`CC`**。
- SCCRC 证件搜索可能返回 **404**，即使[按姓名查询](/identity-validation/colombia/colombian-citizen-by-name)能找到同一人。
- 临时不可用可能表现为 **409**（`Endpoint_out_of_service`）。
- 相关：[按证件查询](/identity-validation/colombia/colombian-citizen)、[按姓名查询](/identity-validation/colombia/colombian-citizen-by-name)、[按序列号查询](/identity/colombia-registraduria-serial)。
