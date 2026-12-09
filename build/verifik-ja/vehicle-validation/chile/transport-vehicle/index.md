# 🇨🇱 チリ — 公共交通車両

> GET /v2/cl/transport-vehicle でチリ公共交通 RNT を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/transport-vehicle/

チリの公共交通車両検証サービスは **RNT** 登録を照会し、バス等の公共交通ナンバーに紐づく事業者・サービス・車両情報を取得できます。

## 公共交通車両照会

### エンドポイント

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

### ヘッダー

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| name | type | required | description |
| --- | --- | --- | --- |
| `plate` | string | yes | Chilean license plate. |

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/transport-vehicle", {
	params: { plate: "BBCC12" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

### レスポンス

#### 200

```json
{
	"data": {},
	"signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### 備考

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.
