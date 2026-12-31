# メキシコ — RFC と税務コンプライアンス（`CURP ↔ RFC`）

> Verifik の KYC・KYB API で、メキシコ SAT の公式 RFC（Registro Federal de Contribuyentes）、homoclave、CURP の逆引き、SAT 第 69 条 / 第 69-B 条のコンプライアンススクリーニングを取得・検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/mexico-rfc/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/rfc`

メキシコ SAT の公式 RFC（Registro Federal de Contribuyentes）、homoclave、CURP の逆引き、SAT 第 69 条 / 第 69-B 条のコンプライアンススクリーニングを取得・検証します。エイリアス GET /v2/mx/sat/rfc でも利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | メキシコの CURP（18 文字）または RFC（*Persona Moral* は 12 文字、*Persona Física* は 13 文字）。大文字と小文字は区別されません。 Example: `LOPE900501HDFGRN01` or `LOPE9005011A8`. |
| `documentType` | `string` | No | `Auto-detected` | 書類の種類: CURP または RFC。省略すると documentNumber の長さから自動判定されます。 Example: `CURP` / `RFC`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP"
}
```

### Sample Responses

#### 200 (Persona Física — Clean)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "rfc": "LOPE9005011A8",
    "homoclave": "1A8",
    "personType": "FISICA",
    "checkDigitValid": true,
    "firstName": "ANA",
    "lastName": "LOPEZ RUIZ",
    "fullName": "ANA LOPEZ RUIZ",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "RUIZ",
    "dateOfBirth": "1990-05-01",
    "gender": "FEMENINO",
    "sex": "M",
    "state": "CIUDAD DE MEXICO",
    "stateCode": "DF",
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": false,
      "in69B": false,
      "status69B": null,
      "inArt69": false,
      "categoriesArt69": [],
      "records": []
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (RFC Lookup — Flagged in Art. 69 / 69-B)

```json
{
  "data": {
    "documentType": "RFC",
    "documentNumber": "AAA080808HL8",
    "curp": null,
    "rfc": "AAA080808HL8",
    "homoclave": "HL8",
    "personType": "MORAL",
    "checkDigitValid": true,
    "firstName": null,
    "lastName": null,
    "fullName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
    "paternalSurname": null,
    "maternalSurname": null,
    "dateOfBirth": null,
    "incorporationDate": "2008-08-08",
    "gender": null,
    "sex": null,
    "state": null,
    "stateCode": null,
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": true,
      "in69B": true,
      "status69B": "Definitivo",
      "inArt69": false,
      "categoriesArt69": [],
      "records": [
        {
          "listType": "69B",
          "taxpayerName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
          "personType": "MORAL",
          "situation": "Definitivo",
          "presumptionSatNotice": "500-05-2016-39369 de fecha 01 de diciembre de 2016",
          "presumptionSatDate": "03/01/2017",
          "presumptionDofDate": "09/01/2017",
          "definitiveSatNotice": "500-05-2017-16236 de fecha 22 de mayo de 2017",
          "definitiveSatDate": "22/06/2017",
          "definitiveDofDate": "10/07/2017"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Invalid Format)

```json
{
  "code": "InvalidRfc",
  "message": "Invalid RFC format. Must be a valid 12-character (Persona Moral) or 13-character (Persona Física) Mexican RFC."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

Verifik の**メキシコ RFC API** は、メキシコの **CURP**（*Clave Única de Registro de Población*）と公式の **RFC**（*Registro Federal de Contribuyentes*）の双方向の変換と税務コンプライアンスの確認を実現します。

- **順引き（`CURP → RFC`）**: 18 文字の CURP を渡すと、国民の検証済み氏名、属性情報、13 文字の RFC、3 文字の homoclave、税務コンプライアンス状況を取得できます。
- **逆引き（`RFC → CURP`）と法人照会**: 13 文字の **Persona Física RFC** または 12 文字の **Persona Moral RFC** を渡すと、公式の構造とチェックディジットを検証し、個人の場合は 18 文字の CURP と完全な属性記録を、法人の場合は登録法人の情報と税務コンプライアンス状況を取得できます。
- **公式の税務コンプライアンススクリーニング（第 69 条・第 69-B 条）**: 照会のたびに、RFC を公式の税務コンプライアンス登録簿（第 69-B 条の架空取引リスト、第 69 条の確定・請求可能・所在不明・有罪判決・取消済みの税債務リストを含む）と自動で照合します。

---

## この API は何を検証しますか？

- **双方向の `CURP ↔ RFC` と homoclave**: CURP から有効な 13 文字の RFC と 3 文字の homoclave を取得、または 13 文字の RFC から 18 文字の `curp` と属性情報を逆引きします。
- **構造とモジュラス 11 チェックディジットの検証**: 12 文字（*Persona Moral*）と 13 文字（*Persona Física*）の RFC を、公式の附属書 III のモジュラス 11 検証アルゴリズムで検証します（`checkDigitValid`、`personType`）。
- **属性情報と氏名の確認**: 登録された法的氏名を `firstName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`（法人の場合は `incorporationDate`）、`gender`、`state` に分けて返します。
- **税務コンプライアンスとブラックリストのスクリーニング（`satCompliance`）**: RFC を、公式の第 69-B 条（*Presuntos*、*Definitivos*、*Desvirtuados*、*Sentencia Favorable*）および第 69 条（*Créditos Firmes*、*Exigibles*、*No Localizados*、*Sentencias*、*Cancelados*）の登録簿と照合します。
- **暗号署名**: 発行元と完全性を証明する、タイムスタンプ付きの Verifik 暗号署名が含まれます。

---

## レスポンスのフィールド

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `documentType` | string | 指定された、または自動判別された入力書類の種類（`"CURP"` または `"RFC"`）。 |
| `documentNumber` | string | 大文字に正規化された入力識別子（`CURP` または `RFC`）。 |
| `curp` | string \| null | 国民の 18 文字の CURP（*Personas Físicas* の場合、CURP で照会したときも、13 文字の RFC から逆引きしたときも含まれます）。 |
| `rfc` | string | 12 文字（*Persona Moral*）または 13 文字（*Persona Física*）の完全なメキシコ RFC。 |
| `homoclave` | string | SAT 公式の 3 文字の homoclave（同名識別用 2 文字 + チェックディジット 1 文字）。 |
| `personType` | string | `"FISICA"`（13 文字の個人 RFC）または `"MORAL"`（12 文字の法人 RFC）。 |
| `checkDigitValid` | boolean | 最後の文字が、SAT 附属書 III の公式モジュラス 11 チェックディジットと一致するかどうかを示します。 |
| `firstName` | string \| null | *Personas Físicas* の名。 |
| `paternalSurname` | string \| null | *Personas Físicas* の第一姓（*apellido paterno*）。 |
| `maternalSurname` | string \| null | *Personas Físicas* の第二姓（*apellido materno*）。 |
| `fullName` | string | 法的氏名（*Persona Física*）または法人の正式名称（*Persona Moral* の *Razón Social*）。 |
| `dateOfBirth` | string \| null | `YYYY-MM-DD` 形式の生年月日（*Personas Físicas*）。 |
| `incorporationDate` | string \| null | `YYYY-MM-DD` 形式の設立日（12 文字の RFC で照会した場合の *Personas Morales*）。 |
| `state` / `stateCode` | string \| null | メキシコの連邦構成体の名称と 2 文字の RENAPO コード。 |
| `satCompliance` | object | SAT 第 69 条および第 69-B 条に関する公式の税務コンプライアンス概要（`isFlagged`、`in69B`、`status69B`、`inArt69`、`categoriesArt69`、`records`）。 |

---

## 料金

| エンドポイントコード | エンドポイント URL | 成功した照会 1 件あたりの料金 |
| --- | --- | --- |
| `mexico_api_rfc_lookup` | `GET /v2/mx/rfc` | **$0.30 USD** |

*注: 他のメキシコ向け本人確認エンドポイント（`/v2/mx/curp`、`/v2/mx/cedula-profesional`）と同様、失敗した照会（404 や 409 など）ではクレジットは消費されません。*

---

## サンドボックスとテスト

**サンドボックス環境**（`mode: sandbox`）でのテスト時は、本番クレジットは差し引かれず、決まったモックデータが返されます。

- **CURP の成功プロファイル**: `documentNumber=LOPE900501HDFGRN01&documentType=CURP` を使用します。テスト用人物 `ANA LOPEZ RUIZ`、RFC `LOPE9005011A8`、`homoclave: "1A8"`、問題のない `satCompliance` を返します。
- **RFC の成功プロファイル**: `documentNumber=LOPE9005011A8&documentType=RFC`（または有効な 12/13 文字の RFC）を使用します。決まった本人情報と `satCompliance` フィールドを返します。
- **404 のトリガー**: `documentNumber=LOPE900404HDFNTF01`（CURP）または `documentNumber=LOPE900404NTF`（RFC）を使用します。HTTP 404 `Record not found.` を返します。

---

## 一般的なユースケース

- **双方向の KYC と税務オンボーディング**: ユーザーが CURP と RFC のどちらを提示しても、CURP と SAT の公式 RFC の両方を取得できます。
- **KYB 仕入先スクリーニング（第 69-B 条 EFOS）**: 支払いの実行や CFDI 請求書の控除の前に、仕入先や取引相手を SAT の公式な第 69-B 条（*Empresas que Facturan Operaciones Simuladas*）および第 69 条の税務債務者リストと自動で照合します。
- **フィンテックと CFDI 請求のコンプライアンス**: 電子請求書を発行する前に、顧客の 12 文字または 13 文字の RFC のチェックディジットが有効で、法的名称と一致することを検証します。
- **給与・人事の検証**: 新入社員の RFC が有効で、属性記録に矛盾がないことを確認します。

---

## 関連エンドポイント

- [🇲🇽 メキシコ — CURP](/verifik-ja/identity/mexico): CURP による包括的な個人情報の検証。
- [🇲🇽 メキシコ — 専門職免許](/verifik-ja/identity/mexico-cedula-profesional): 公式の大学学位と専門職免許を照会します。
- [🇲🇽 メキシコ — INE 検証](/verifik-ja/identity/mexico-ine): メキシコの公式な有権者証を検証します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/mx/rfc
```

- クエリパラメータ: `documentNumber`、`documentType`
