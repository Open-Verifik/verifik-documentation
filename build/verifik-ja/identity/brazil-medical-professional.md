# ブラジル — 医師（CRM）

> CRM 登録番号と州（UF）、または氏名でブラジルの医療専門職を検証・照会します。CPF と生年月日による相互検証も任意で行えます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/brazil-medical-professional/

### Endpoint

**GET** `https://api.verifik.co/v2/br/medical-professional`

CRM 登録番号と州（UF）、または氏名でブラジルの医療専門職を検証・照会します。CPF と生年月日による相互検証も任意で行えます。エイリアス GET /v2/br/health-worker でも利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | CRM 登録番号で照会する場合は CRM を指定します。 |
| `documentNumber` | `string` | No | — | 医師の CRM 登録番号（最大 7 桁）。エイリアス: crm。 Example: `123456`. |
| `uf` | `string` | No | — | ブラジルの州を表す 2 文字のコード（AC、AL、AM、AP、BA、CE、DF、ES、GO、MA、MG、MS、MT、PA、PB、PE、PI、PR、RJ、RN、RO、RR、RS、SC、SE、SP、TO）。 |
| `cpf` | `string` | No | — | dateOfBirth と相互検証するための 11 桁のブラジル CPF（書式の有無は問いません）。 Example: `12345678909`. |
| `dateOfBirth` | `string` | No | — | cpf と相互検証するための DD/MM/YYYY 形式の生年月日。 Example: `15/05/1980`. |
| `fullName` | `string` | No | — | 医師の氏名（3 文字以上）。 Example: `CARLOS EDUARDO SILVA`. |

### Example Query

```json
{
  "documentType": "CRM",
  "documentNumber": "123456",
  "uf": "SP",
  "cpf": "12345678909",
  "dateOfBirth": "15/05/1980",
  "fullName": "CARLOS EDUARDO SILVA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "CARLOS",
      "EDUARDO",
      "SILVA"
    ],
    "cpf": null,
    "crm": "123456",
    "dateOfBirth": null,
    "documentNumber": "123456",
    "documentType": "CRM",
    "firstName": "CARLOS",
    "fullName": "CARLOS EDUARDO SILVA",
    "identityValidated": null,
    "isActive": true,
    "isHealthWorker": true,
    "lastName": "EDUARDO SILVA",
    "licenses": [
      {
        "crm": "123456",
        "fullName": "CARLOS EDUARDO SILVA",
        "isActive": true,
        "registrationType": "Principal",
        "registrationTypeCode": "P",
        "specialties": [
          {
            "name": "CARDIOLOGIA",
            "raw": "CARDIOLOGIA - RQE Nº: 45120",
            "rqe": "45120"
          },
          {
            "name": "CLÍNICA MÉDICA",
            "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
            "rqe": "32110"
          }
        ],
        "status": "Regular",
        "statusCode": "A",
        "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
        "uf": "SP",
        "updatedAtDate": "01/11/2026"
      }
    ],
    "matchMethod": "crm_uf",
    "registrationType": "Principal",
    "registrationTypeCode": "P",
    "specialties": [
      {
        "name": "CARDIOLOGIA",
        "raw": "CARDIOLOGIA - RQE Nº: 45120",
        "rqe": "45120"
      },
      {
        "name": "CLÍNICA MÉDICA",
        "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
        "rqe": "32110"
      }
    ],
    "status": "Regular",
    "statusCode": "A",
    "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
    "uf": "SP",
    "updatedAtDate": "01/11/2026"
  },
  "signature": {
    "dateTime": "November 4, 2026 6:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "Either (documentNumber/crm and uf) or fullName is required."
}
```

ブラジルの全 27 の州管轄（*Unidades Federativas* — `UF`）に登録された医師の登録情報を検証・取得します。**CRM 番号と州（`uf`）**または**氏名（`fullName`）**で照会できます。

CRM 番号と `uf` で照会する場合、医師の 11 桁の `cpf` と `dateOfBirth`（`DD/MM/YYYY`）を任意で指定し、その本人情報が登録医師と一致するかを相互検証することもできます（`identityValidated: true | false`）。

## API リファレンス

### 登録ステータスコード（`statusCode` / `status`）

| Code | ステータスのラベル | `isActive` | 説明 |
| :---: | :--- | :---: | :--- |
| `A` | `Regular` | `true` | 医師は正規に登録されており、医療行為を行う資格があります。 |
| `B` | `Suspensão parcial permanente` | `false` | 障害のある状態による恒久的な一部停止。 |
| `C` | `Cassado` | `false` | 確定した倫理・職業上の審判により医師免許が取り消された状態。 |
| `E` | `Inoperante` | `false` | 5 年を超えて活動していない、または所在不明。 |
| `F` | `Falecido` | `false` | 死亡。 |
| `G` | `Sem o exercício da profissão na UF` | `false` | 照会した州（`UF`）では診療していません。 |
| `I` | `Interdição cautelar - total` | `false` | 医療行為の予防的な全面禁止。 |
| `J` | `Suspenso por ordem judicial - parcial` | `false` | 裁判所の命令による一部停止。 |
| `L` | `Cancelado` | `false` | 本人の申請または行政上の期限により登録取消。 |
| `M` | `Suspensão total temporária` | `false` | 障害のある状態による一時的な全面停止。 |
| `N` | `Interdição cautelar - parcial` | `false` | 予防的な一部業務禁止。 |
| `O` | `Suspenso por ordem judicial - total` | `false` | 裁判所の命令による全面停止。 |
| `P` | `Aposentado` | `false` | 引退による登録取消。 |
| `R` | `Suspensão temporária` | `false` | 懲戒手続きによる一時停止（最長 30 日）。 |
| `S` | `Suspenso - total` | `false` | 障害のある状態による全面停止。 |
| `T` | `Transferido` | `false` | 別の州（`UF`）へ登録を移転。 |
| `X` | `Suspenso - parcial` | `false` | 障害のある状態による一部停止。 |

### 登録の種類（`registrationTypeCode` / `registrationType`）

| Code | 登録の種類 |
| :---: | :--- |
| `P` | `Principal` |
| `S` | `Secundária` |
| `V` | `Provisória` |
| `T` | `Temporária` |
| `E` | `Estudante Médico Estrangeiro` |

### サンドボックスのテストデータ

サンドボックス環境では、結果が固定された次のテスト用識別子を使用してください。

| `documentNumber` (`crm`) | `uf` | `fullName` | シナリオ |
| :--- | :---: | :--- | :--- |
| `123456` | `SP` | `CARLOS EDUARDO SILVA` | 有効な医師（`statusCode: "A"`、`status: "Regular"`、`isActive: true`、専門は循環器内科と内科）。`identityValidated: true` を得るには `cpf=12345678909` と `dateOfBirth=15/05/1980` を渡します。 |
| `654321` | `RJ` | `MARIANA COSTA OLIVEIRA` | 一時停止中（`statusCode: "R"`、`status: "Suspensão temporária"`、`isActive: false`）。 |
| `777777` | `MG` | `ROBERTO ALMEIDA SANTOS` | 引退済み（`statusCode: "P"`、`status: "Aposentado"`、`isActive: false`）。 |
| `999999` or `90040401` | `SP` | — | `404 NotFound` のシミュレーションを返します。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/br/medical-professional
```

- クエリパラメータ: `documentType`、`documentNumber`、`uf`、`cpf`、`dateOfBirth`、`fullName`
