# コロンビア本人確認 API（cédula / Registraduría）

> Verifik の本人確認 API で、コロンビアの cédula を Registraduría の記録と照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

コロンビア国民と移民を、Registraduría Nacional del Estado Civil の公式記録とリアルタイムで照合します。Cédula de Ciudadanía (CC) と Permiso por Protección Temporal (PPT) に対応しています。同じフィールドでの POST も利用できます。

- Registraduría の公式ソース
- Ley 1581 de 2012 に準拠
- POST /v2/co/cedula にも対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | **`CC`**（Cédula de Ciudadanía）または **`PPT`**（Permiso por Protección Temporal）のみ（`NIT` や `CE` は不可）。 Values: `CC`, `PPT`. |
| `documentNumber` | `string` | Yes | — | **5～10** 文字（API で検証）。スペースやピリオドを入れず、数字のみを入力してください。 Example: `123456789`. |

同じパスは `GET https://verifik.app/v2/co/cedula` でも利用できます。同じフィールドでの `POST` にも対応しています。

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200 OK

Registraduría の記録から確認済みの本人情報が返されます。

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
}
```

#### 404 Not Found

公式の登録簿に一致する記録が見つかりません。

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Type

必須のクエリパラメータ documentType がありません。

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 Invalid Type

対応していない documentType の値が指定されました。

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 Missing Number

必須のクエリパラメータ documentNumber がありません。

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

製品ページ: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/)。

Verifik の本人確認 API は、政府の公式データを使ってコロンビア国民の本人確認を行います。KYC（Know Your Customer）プロセスの効率化、不正防止、規制要件への対応を手間なく実現できるよう設計されています。

ユーザー、従業員、顧客の本人確認を迅速・安全・自動で行いたい企業のための連携です。

## この API は何を検証しますか？

API は公式記録に直接接続し、次の内容を検証します。

-   **氏名と ID 番号**: このエンドポイントは *Cédula de Ciudadanía*（**CC**）と *Permiso por Protección Temporal*（**PPT**）が対象です。**CE** には対応していません（外国人 ID には専用の CE エンドポイントを使用してください）。
-   **書類のステータス**: *Registraduría Nacional del Estado Civil* のデータベースで現在のステータスを確認します。
-   **発行と有効性**: 発行日と、書類が現在有効かどうかを確認します。
-   **本人情報の一致**: 指定された氏名が ID 番号と一致することを確認します。

これらの情報を確認することで、相手が実在し有効な書類を所持していると確信でき、なりすましや不正のリスクを大幅に下げられます。

### 注意事項

- 市民カードには `documentType=CC`、一時保護許可証には `PPT` を使用します。
- 同じパス: `GET https://verifik.app/v2/co/cedula`。同じフィールドでの **`POST`** にも対応しています。

---

## 一般的なユースケース

-   **フィンテック・銀行**: 口座開設や融資申込の際に本人確認を即座に行えます。
-   **EC・配送**: プラットフォームで活動を始める前に、ユーザーや配達員を認証します。
-   **人事・採用**: 採用プロセスの中で候補者の書類を検証します。
-   **保険・医療**: 保険証券の発行や医療給付の前に本人確認を行います。

## 公式ソースと信頼性

コロンビアの *Registraduría Nacional del Estado Civil* に直接接続し、検証済みの最新情報をお届けします。
すべての照会は、次を含むセキュリティと規制の基準を厳守して処理されます。

-   **Ley 1581 de 2012**（個人データ保護）
-   UIAF および Superintendencia Financiera de Colombia の **KYC/AML 通達**

## 主なメリット

-   **コンプライアンスの自動化**: ユーザーに負担をかけずに KYC チェックを効率化し、不正を防ぎます。
-   **即時の結果**: 数秒で検証が完了し、リアルタイムのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: コロンビア政府から直接取得したデータを利用できます。
-   **簡単な連携**: REST API で手軽に接続でき、対応 SDK も利用できます。

## コンプライアンスとセキュリティ

お客様のデータの安全を最優先しています。Verifik は高度な暗号化（HTTPS/TLS 1.3）と厳格なプライバシー管理基準により機密性を確保します。
サービスの可用性は 24 時間 365 日監視され、ロールベースのアクセス制御でチームのアクセスを保護します。

## Verifik について

Verifik は、ラテンアメリカ全域の本人確認、コンプライアンス、不正防止をリードするプラットフォームです。
Verifik の API は KYC、KYB、AML、生体認証のプロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイなどの公式データソースと企業をつなぎます。

## 関連 API

コロンビア向けのその他の確認サービスもご覧ください。

-   [**INPEC 身元調査**](/verifik-ja/background-check/colombia-inpec): 犯罪記録と司法上の履歴を確認します。
-   [**SIGEP 公務員確認**](/verifik-ja/legal/sigep-public-servant-by-number): 公務員としての在職状況を検証します。
-   [**RUNT 車両検証**](/verifik-ja/vehicle-validation/colombia/runt-vehicle-by-plate): 車両の履歴と所有者を確認します。

## よくある質問（FAQ）

  この API はコロンビアのデータ保護法に準拠していますか？

    はい。Verifik は **Ley 1581 de 2012（Habeas Data）** に準拠し、UIAF と Superintendencia Financiera が定める KYC/AML 規制を遵守しています。すべてのデータは、適切な許可のもとで安全に処理されます。

  どの種類の書類を確認できますか？

    API は、コロンビア国民の **Cédula de Ciudadanía (CC)** と、ベネズエラ移民の **Permiso por Protección Temporal (PPT)** に対応しています。

  データはリアルタイムで取得されますか？

    はい。API は政府の公式ソースに直接接続し、**リアルタイム**で最新情報を提供するため、常に最新の本人確認状況を把握できます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/cedula
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- 必須のクエリパラメータ: `documentType`（`CC` | `PPT`）、`documentNumber`（5～10 文字、スペースやピリオドなし）。
