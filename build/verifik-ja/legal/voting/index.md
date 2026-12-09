# 投票

> Registraduría Nacional del Estado Civil からコロンビア市民の投票情報を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/voting/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/votacion`

投票情報サービスでは、「Registraduría Nacional del Estado Civil」からコロンビア市民の投票詳細を取得できます。市民の文書番号を指定すると、住所、県、市区町村、投票テーブル、投票所などの情報にアクセスできます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | 照会する人物の文書番号（スペースや点なし）。 Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "address": "Calle 123 #45-67",
    "department": "Cundinamarca",
    "municipality": "Bogotá D.C.",
    "pollingTable": "123",
    "votingStation": "Colegio San José",
    "votingStationAddress": "Carrera 7 #32-16",
    "status": "active"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Voter not found",
  "code": "VOTER_NOT_FOUND"
}
```

## コロンビア市民の投票情報の取得

## ユースケース

- **有権者登録の確認**: 登録ステータスを確認
- **選挙日サポート**: 有権者が投票所を見つけるのを支援
- **人口統計分析**: 有権者の分布を分析
- **選挙モニタリング**: 参加と登録を追跡
- **市民参加**: 民主的プロセスと有権者教育を支援

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```

- Query params: `documentNumber`
