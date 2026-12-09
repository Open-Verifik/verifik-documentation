# パナマ — 弁護士の適格

> パナマの弁護士適格番号を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/panama-lawyer-idoneidad/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/lawyer/idoneidad`

一致には氏名、適格番号、状態があります。不明な番号は 404 NotFound です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | `string` | Conditional | — | 弁護士の適格番号。1–10桁。別名 licenseNumber。どちらかは必須です。 Example: `12345`. |
| `issueDate` | `string` | No | — | 任意の発行日 DD-MM-YYYY。 Example: `01-02-2010`. |

### Example Query

```json
{
  "idoneidad": "12345",
  "issueDate": "01-02-2010"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (パラメータ不足)

```json
{
  "code": "MissingParameter",
  "message": "idoneidad or licenseNumber is required."
}
```

#### 404 (該当なし)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未認証)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (情報源が利用不可)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**弁護士の適格**照会は番号でパナマの弁護士証を読みます。`idoneidad` または別名 `licenseNumber` を 1–10 桁で送ります。任意の `issueDate` は `DD-MM-YYYY` です。番号が無いと 409 `MissingParameter` です。

## 応答に含まれる項目

- 適格番号と氏名
- `status`

## 用途

- 書面の前に弁護士を確認します。
- 発行日があれば突き合わせます。
- 数字でない適格番号を拒否します。

---

## API リファレンス

### 注意

- `idoneidad` または `licenseNumber` を送ります。
- 数字だけ 1–10 桁。
- 不明な番号は 404 `NotFound` です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `idoneidad: "12345"` | 弁護士記録のある 200。 |
| 必須値が無い | Omit `idoneidad` and `licenseNumber` | 409 MissingParameter。 |
| 不明な値 | `idoneidad: "999999"` | 番号が不明だと 404 NotFound。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

- Query params: `idoneidad`, `issueDate`
