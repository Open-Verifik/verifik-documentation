# 🇨🇱 チリ — 車両情報

> ナンバープレートでチリの車両を検証します。技術データ、罰金有無、可能であれば所有者の RUT を取得でき、フリート、保険、資産確認に最適です。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle`

ナンバープレート（plate、スペースやドットなし）で照会します。一般的なフィールドには、メーカー、車種、年式、VIN/シャーシ、エンジン、色、車両種別、罰金サマリー、登記が公開している場合は 所有者の RUT などが含まれます。フリートオンボーディング、担保確認、請求 ワークフローに使用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 現行形式 BB-CC-12（BBCC12 として送信。4文字+2桁、スペース・ドットなし）。 |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

チリの車両検証サービスは、車両情報の包括的な検証機能を提供します。本サービスでは、チリで登録された車両に関する詳細情報を取得できます。

関連するチリ車両 endpoint:

- **車両情報 (`v2/cl/vehicle`)**: 一般的な車両登録情報。
- **車両技術検査 (`v3/cl/vehicle`)**: 技術検査ステータスと履歴。[チリ - 車両技術検査](/verifik-ja/vehicle-validation/chile/vehicle-technical-review) を参照してください。
- **車両 SOAP (`v2/cl/vehicle-soap`)**: 強制保険証明書。[チリ - 車両 SOAP](/verifik-ja/vehicle-validation/chile/vehicle-soap) を参照してください。

## 車両情報照会

## 機能

### 車両情報照会

- **車両登録**: チリにおける車両登録を検証します。
- **技術仕様**: シャーシ番号、エンジン番号、製造元、モデルを取得します。
- **車両詳細**: 年式、色、種別の情報にアクセスできます。
- **所有者情報**: 車両所有者の RUT と詳細情報を取得します。
- **罰金状況**: 当該車両に紐づく未払い罰金の有無を確認できます。
- **盗難状況**: 車両に盗難届が出されているかを検証します。
- **公共交通**: 公共交通分類を確認できます。

### 一般機能

- **複数のプログラミング言語に対応**: JavaScript、Python、PHP、Swift をサポートします。
- **リアルタイムデータ**: 最新の情報にアクセスできます。
- **包括的なエラーハンドリング**: 各種シナリオに対応した詳細なエラーレスポンスを提供します。
- **構造化されたレスポンス**: 署名検証付きの整形された JSON レスポンスを返します。
- **チリ登録機関との連携**: チリの公式車両データベースに直接アクセスできます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```

- Query params: `plate`
