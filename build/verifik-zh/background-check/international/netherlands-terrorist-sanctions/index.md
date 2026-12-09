# 荷兰国家恐怖主义制裁名单

> 查询个人或组织是否列入荷兰政府发布的荷兰国家恐怖主义制裁名单。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/netherlands-terrorist-sanctions/

查询个人或组织是否列入**荷兰国家恐怖主义制裁名单**。荷兰政府发布该名单，用于荷兰。

荷兰公布国家恐怖主义制裁名单，列入受荷兰国家恐怖制裁措施约束的个人和实体。

可发送 `fullName`、`documentNumber` 或两者。至少提供其中一项。查询与已发布记录匹配时，`foundInNetherlandsTerroristSanctions` 为 `true`，否则为 `false`。命中时 `details` 包含被指定姓名、主管机关、指定日期、来源提供时的别名以及备注。可将结果用于 KYC、反洗钱/反恐怖融资、供应商准入和付款筛查。在采信之前复核每一条命中。本次调用不替代官方名单，也不是法律认定。

## API 参考

### Endpoint

```http
GET https://api.verifik.co/v2/netherlands-terrorist-sanctions
```

成功响应包含 `data.fullName`、来源记录拆分姓名时的 `data.firstName` 与 `data.lastName`、请求中附带时的 `data.documentNumber`、`data.foundInNetherlandsTerroristSanctions` 以及 `data.details`。命中时，`details` 包含被指定姓名、主管机关、指定日期、来源提供时的别名以及备注。`signature` 对象包含 `dateTime` 以及消息 `Certified by Verifik.co`。当 `foundInNetherlandsTerroristSanctions` 为 `false` 时，`details` 为空对象。

### Headers

| 名称            | 值                  | 说明          |
| ------------- | ------------------ | ----------- |
| Content-Type  | `application/json` | 请求格式        |
| Accept        | `application/json` | 响应格式        |
| Authorization | `Bearer <token>`   | Verifik JWT |

### Parameters

| 参数               | 类型     | 是否必填 | 示例                       | 说明                                        |
| ---------------- | ------ | ---- | ------------------------ | ----------------------------------------- |
| `fullName`       | string | 条件必填 | `SAMPLE DESIGNATED NAME` | 个人的法定姓名或组织的注册名称。未发送 `documentNumber` 时必填。 |
| `documentNumber` | string | 条件必填 | `A1234567`               | 不含空格的身份证件号码或机构注册号。未发送 `fullName` 时必填。     |

### 使用场景

- **恐怖分子指定筛查：** 对照该已公布的指定名单核查相关方。
- **反恐怖融资控制：** 将结果用于付款筛查和恐怖融资复核。
- **升级处理：** 在继续之前将命中提交合规复核。

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/netherlands-terrorist-sanctions",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/netherlands-terrorist-sanctions"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/netherlands-terrorist-sanctions?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <token>"
```

### Response

#### 200（命中）

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInNetherlandsTerroristSanctions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Netherlands National Sanctionlist Terrorism",
      "sourceList": "netherlands-terrorist-sanctions",
      "authority": "the Dutch government",
      "designationDate": "2024-01-01",
      "aliases": [
        "SAMPLE ALIAS"
      ],
      "remarks": "Sample designation payload."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200（未命中）

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInNetherlandsTerroristSanctions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

### Notes

- 请发送 `fullName` 或 `documentNumber`。至少提供一项。若两者都缺失，API 返回 HTTP 409，代码为 `MissingParameter`，消息为 `Either fullName or documentNumber must be provided`。
- `foundInNetherlandsTerroristSanctions` 在查询命中本名单记录时为 `true`，未命中时为 `false`。未命中时 `details` 为空对象。
- 命中示例展示响应结构。实际命中会返回该记录在本名单上公布的属性。
- 命中是供合规复核的筛查结果。它不是法律认定，也不替代官方来源。
- 请在 `Authorization` 头中使用 Bearer JWT 进行认证。
- 结果反映调用当时的名单。需要更新结果时，请重新发起请求。
