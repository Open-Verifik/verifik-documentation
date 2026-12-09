# 🇵🇪 ペルー — 外国人 ID

> ペルーに居住する外国人の身分証を検証する、外国人居住者向けの本人確認サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/peru-foreigner-id/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/foreigner-id/ce`

ペルーの外国人向け CE（Cédula de Extranjero） を、documentNumber と dateOfBirth（DD/MM/YYYY）で照会します。在留状況・国籍・外国人登録に関する情報などを返し、レスポンスには真正性を示す署名が含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 照会対象者の文書番号。 Example: `005015372`. |
| `dateOfBirth` | `string` | Yes | — | 文書所有者の生年月日。 Example: `16/08/1993`. |

### Example Query

```json
{
  "documentNumber": "005015372",
  "dateOfBirth": "16/08/1993"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "CORDERO",
      "SANCHEZ",
      "ANA",
      "RENE"
    ],
    "dateOfBirth": "16/08/1993",
    "documentNumber": "005015372",
    "firstName": "ANA RENE",
    "foreignerIdExpiration": "12/08/2025",
    "foreignerIdLastIssuance": "12/08/2021",
    "fullName": "ANA RENE CORDERO SANCHEZ",
    "immigrationStatus": "HUMANITARIA",
    "lastName": "CORDERO CAMPERO",
    "nationality": "VENEZOLANA",
    "residenceExpiration": "26/02/2025"
  },
  "signature": {
    "dateTime": "November 6, 2024 3:22 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "K0MMA"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber 不足

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - 不正な dateOfBirth フォーマット

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

ペルーの本人確認サービスでは、外国人 ID 番号を指定して、ペルーにおける個人の本人確認を行えます。本サービスは、対象者の氏名やその他の関連情報（在留資格、国籍、在留期限、外国人 ID の詳細）を返し、レスポンスの真正性を保証する署名も含まれます。

ペルーの外国人居住者を検証し、その在留資格や文書の有効性を取得する用途に有効です。

## 機能

- **外国人 ID 検証**: ペルーにおける外国人の身分証明書を検証します。
- **在留資格の確認**: 現在の在留資格（例: HUMANITARIA）を取得します。
- **国籍情報**: 外国人居住者の国籍情報を取得します。
- **文書の有効性**: 外国人 ID の有効期限および直近の発行日を確認します。
- **在留状況**: 在留期限を検証します。
- **個人情報**: 氏名、名、姓、生年月日にアクセスできます。
- **文書番号の検証**: 外国人文書番号を検証します。
- **日付フォーマット検証**: 生年月日が正しいフォーマット（DD/MM/YYYY）であることを保証します。
- **複数のプログラミング言語に対応**: JavaScript、Python、PHP、Swift をサポートします。
- **リアルタイムデータ**: 最新の外国人情報にアクセスできます。
- **包括的なエラーハンドリング**: 各種シナリオに対応した詳細なエラーレスポンスを提供します。
- **ペルー入国管理との連携**: ペルーの公式入国管理データベースに直接アクセスできます。
- **外国人文書管理**: 外国人 ID のライフサイクル全体を追跡します。
- **在留コンプライアンス**: 在留状況や有効期限を監視します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/foreigner-id/ce
```

- Query params: `documentNumber`, `dateOfBirth`
