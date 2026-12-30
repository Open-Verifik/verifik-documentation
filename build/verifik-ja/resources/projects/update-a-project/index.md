# プロジェクトの更新

> フロントエンドのウィザードと同じ段階的な手順でプロジェクト設定を更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/update-a-project/

### Endpoint

**PUT** `https://api.verifik.co/v3/projects/{id}`

SmartEnroll フロントエンドのウィザードと同じ段階的な方法で、プロジェクトの設定を更新します。このエンドポイントは部分的な更新に対応しており、他の部分に影響を与えずに特定のセクションだけを変更できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | プロジェクトの一意の識別子 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Updated Project Name",
  "allowedCountries": [
    "United States",
    "Canada"
  ],
  "dataProtection": {
    "name": "Updated DPO",
    "email": "updated-dpo@example.com",
    "address": "789 New St",
    "city": "Toronto",
    "country": "Canada",
    "postalCode": "M5H 2N2"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Updated Project Name",
    "identifier": null,
    "contactEmail": "new-admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 6,
    "lastStep": 6,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada",
      "Mexico"
    ],
    "dataProtection": {
      "name": "Updated DPO",
      "email": "updated-dpo@example.com",
      "address": "789 New St",
      "address2": "",
      "city": "Toronto",
      "country": "Canada",
      "postalCode": "M5H 2N2"
    },
    "branding": {
      "bgColor": "#1a365d",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#3182ce",
      "buttonTxtColor": "#ffffff",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#1a202c",
      "logo": "https://example.com/logo.png",
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  },
  "status": "completed"
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### 注意事項

- **段階的な更新**: このエンドポイントは、SmartEnroll フロントエンドのウィザードと同じ 6 ステップの設定プロセス（データ保護、サインアップフォーム、書類、ライブネス、連携、ブランディング）に対応しています。
- **部分的な更新**: 任意のフィールドの組み合わせを更新できます。指定したフィールドだけが更新され、その他は変更されません。
- **プロジェクトフローの作成**: projectFlow のないプロジェクトで `projectFlow` のフィールドを更新すると、新しいプロジェクトフローが自動的に作成されます。
- **デモモード**: `demoMode: true` で有効化／更新できます。指定がない場合は 6 桁の OTP が自動生成されます。独自の `demoOTP` を設定することもできます。
- **検証**: projectFlow の設定を含むプロジェクトを更新する場合、整合性を確保するため、すべてのフィールドが設定全体に照らして検証されます。
- **ステップの値**: `steps.document` と `steps.liveness` には `mandatory`、`optional`、`skip` を指定できます。
- **検証方法**: `steps.document` が "skip" でない場合は必須です。使用できる値: `SCAN_ZERO`、`SCAN_PROMPT`、`SCAN_STUDIO`。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v3/projects/{id}
```

- パスパラメータ: `id`
