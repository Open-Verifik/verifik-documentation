# 新しいトークンの作成と以前のトークンの失効

> 安全のため、新しいトークンを作成し、以前のトークンをすべて失効させます
> Canonical docs: https://docs.verifik.co/verifik-ja/authentication/create-new-token-and-revoke-previous-tokens/

### Endpoint

**POST** `https://api.verifik.co/v2/auth/renew-and-revoke`

現在有効なトークンを使って、以前のトークンをすべて失効させ、30 日間有効な新しい Verifik JWT を発行します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## トークンの失効と更新 (POST)

このサービスは 2 つの処理を行います。

1. ほかのサービスで以前に生成されたすべてのトークンを失効させます。
2. まったく新しいトークンを作成します。通常の Verifik トークンと同じく、30 日で期限が切れます。

有効なトークンを渡すだけで、残りはサービスが処理します。このサービスを使った後は、新しく生成されたトークンだけが使えます。

**トークンを他人に使われていると感じる場合や、Verifik のサービスを使っているのが自分とチームだけだと確信できない場合に、このサービスを使ってください。**

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```
