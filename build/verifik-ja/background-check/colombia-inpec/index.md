# コロンビア — INPEC（収容者照会）

> コロンビア国家刑務所・矯正機関（INPEC）の管理下で身柄拘束されている人の照会を行います。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-inpec/

### Endpoint

**GET** `https://api.verifik.co/v2/co/inpec`

INPEC（コロンビア国家刑務所・矯正機関）が管理する施設における個人の現在の収容状態を検証するサービスです。本エンドポイントは、対象者が INPEC の管理する拘禁施設に現に身柄を拘束されているかを検証し、法的状態、収容形態、収容施設、刑務システム内の固有識別番号などの詳細情報を提供します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: CC, CE。 |
| `documentNumber` | `string` | Yes | — | 照会対象者の文書番号。スペースやドットを含めずに入力してください。 Example: `80086615`. |
| `firstSurname` | `string` | Yes | — | 照会対象者の第一姓。 Example: `MURCIA`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80086615",
  "firstSurname": "MURCIA"
}
```

### Sample Responses

#### 200 - 該当あり

```json
{
  "data": {
    "documentNumber": "80086615",
    "documentType": "CC",
    "firstSurname": "MURCIA",
    "legend": "Se encontró un registro de Persona privada de la libertad con los siguientes datos",
    "records": [
      {
        "admissionStatus": "INTRAMURAL",
        "gender": "MASCULINO",
        "identification": "80086615",
        "legalStatus": "CONDENADO",
        "name": "DAVID EDUARDO HELMUT MURCIA GUZMAN",
        "prison": "COMPLEJO CARCELARIO Y PENITENCIARIO BOGOTA",
        "uniqueNumber": "277351"
      }
    ]
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "YKOR5"
}
```

#### 200 - 該当なし

```json
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstSurname": "EXAMPLE",
    "legend": "No se encontraron registros de Persona privada de la libertad",
    "records": []
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (パラメーター不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing firstSurname\n"
}
```

#### 409 (不正な文書タイプ)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

## API リファレンス

### レスポンスフィールド

#### Data オブジェクト

| フィールド        | 型     | 説明                                                  |
| ----------------- | ------ | ----------------------------------------------------- |
| `documentNumber`  | string | 照会対象者の文書番号                                   |
| `documentType`    | string | 文書タイプ（CC または CE）                             |
| `firstSurname`    | string | 照会対象者の第一姓                                     |
| `legend`          | string | 該当の有無を示すメッセージ                             |
| `records`         | array  | 収容記録の配列（該当なしの場合は空配列）               |

#### Records オブジェクト（該当ありの場合）

| フィールド          | 型     | 説明                                                                                |
| ------------------- | ------ | ----------------------------------------------------------------------------------- |
| `admissionStatus`   | string | 収容形態（例: "INTRAMURAL" は施設内収容を意味します）                                |
| `gender`            | string | 受刑者の性別（MASCULINO / FEMENINO）                                                |
| `identification`    | string | 識別番号                                                                            |
| `legalStatus`       | string | 法的状態（例: "CONDENADO" は受刑者、"SINDICADO" は被疑者を意味します）              |
| `name`              | string | 受刑者の氏名                                                                        |
| `prison`            | string | 拘禁されている刑務所または刑務複合施設の名称                                        |
| `uniqueNumber`      | string | INPEC システム内の固有識別番号                                                      |

### 機能

- **リアルタイムの収容状況**: INPEC 施設内の現在の収容状況を照会できます。
- **包括的な情報**: 法的状態、収容形態、性別、収容施設の情報を返します。
- **法令遵守**: 司法・安全保障目的のための公式 INPEC データを利用できます。
- **構造化されたレスポンス**: 統合しやすい整理されたデータ形式で返却されます。
- **複数のプログラミング言語に対応**: JavaScript、Python、PHP、Swift をサポートします。
- **エラーハンドリング**: 各種シナリオに対応した包括的なエラーレスポンスを提供します。

### ユースケース

- **バックグラウンド調査**: 対象者に現行の収容記録があるかを確認します。
- **法的デューデリジェンス**: 司法手続きにおける法的状態を確認します。
- **セキュリティスクリーニング**: 雇用やセキュリティクリアランスのための情報を検証します。
- **家族による確認**: 親族による拘禁状況の確認を可能にします。
- **コンプライアンス確認**: 機微なポジションに関する規制遵守を確保します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/inpec
```

- Query params: `documentType`, `documentNumber`, `firstSurname`
