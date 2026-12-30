# コロンビア — 医療・社会保障の加入状況

> GET /v2/co/afiliaciones で、コロンビアの EPS、ARL、年金（AP）、家族手当基金、退職金（cesantías）を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/verify-colombian-affiliations/

### Endpoint

**GET** `https://api.verifik.co/v2/co/afiliaciones`

クエリ専用の GET です。documentType、documentNumber、date（DD/MM/YYYY）を渡してください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PE のいずれか。 |
| `documentNumber` | `string` | Yes | — | スペースや記号を含まない書類番号（最小の長さは API で検証されます）。 Example: `123456789`. |
| `date` | `string` | Yes | — | DD/MM/YYYY 形式の書類発行日。 Example: `05/05/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "05/05/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informaciónPersonal": {
      "fechaCorte": "2022-08-19",
      "documentoIdentidad": "CC 123456789",
      "primerNombre": "MATEO",
      "segundoNombre": "",
      "primerApellido": "VERIFIK",
      "segundoApellido": "",
      "sexo": "M"
    },
    "eps": {
      "fechaCorte": "2022-08-19",
      "eps": "FAMISANAR E.P.S. LTDA - CAFAM - COLSUBSIDIO -CM",
      "regimen": "Subsidiado",
      "fechaAfiliacion": "01/09/2020",
      "estadoAfiliacion": "Activo",
      "tipoAfiliado": "CABEZA DE FAMILIA",
      "departamentoMunicipio": "BOGOTA D.C."
    },
    "ap": {
      "fechaCorte": "2022-08-19",
      "pensiones": [
        {
          "regimenPensional": "PENSIONES: AHORRO INDIVIDUAL",
          "administradoraPensional": "SOCIEDAD ADMINISTRADORA DE FONDOS DE PENSIONES Y CESANTIAS PORVENIR SA",
          "fechaAfiliacionPensional": "1996-03-01",
          "estadoPensional": "Inactivo"
        }
      ]
    },
    "arl": {
      "fechaCorte": "2022-08-19",
      "riesgos": [
        {
          "administradora": "POSITIVA COMPAÑIA DE SEGUROS",
          "fecha": "2016-09-01",
          "estado": "Activa",
          "actividad": "…",
          "municipioLaboral": "Bogotá, D.C.- BOGOTÁ"
        }
      ]
    },
    "cajaCompensacion": {
      "fechaCorte": "2022-08-19",
      "cajas": []
    },
    "cesantias": {
      "fechaCorte": "2022-08-19",
      "cesantias": []
    }
  },
  "signature": {
    "dateTime": "August 30, 2022 2:49 PM",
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

#### 404 - Incorrect date

```json
{
  "code": "NotFound",
  "message": "The expedition date is incorrect."
}
```

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE]"
}
```

#### 409 - Connection

```json
{
  "code": "Conflict",
  "message": "Unable to connect to the source. Please try again later."
}
```

Verifik は、**書類の種類**、**書類番号**、**書類の発行日**を使い、公式の**健康・社会保障**ソース（**RUAF / SISPRO** のフローを含む）からコロンビアの個人の**加入データと個人データ**を返します。一般的なブロックは **EPS**（健康）、**ARL**（労災）、**年金（AP）**、**caja de compensación**、**cesantías** で、ソースから返された場合は**個人**フィールドも含まれます。

このエンドポイントは **GET 専用**です（クエリパラメータ）。このデータの利用が許可されている**雇用**、**福利厚生**、**コンプライアンス**のチェックに使用してください。

## この API が返す内容

- **個人**の概要（氏名、ID 情報、性別、基準日。取得できる場合）
- **EPS**: 制度区分、加入日、ステータス、自治体など
- **ARL**: 管理機関、活動、自治体を含むリスク項目
- **年金（AP）**: 年金制度と管理機関
- **caja de compensación** と **cesantías** のブロック（空の配列の場合があります）
- **署名付き**の Verifik レスポンス

## 機能

- 検証で**対応している書類の種類**: **CC**、**CE**、**PA**、**PE**
- **発行日**は **`DD/MM/YYYY`** 形式である必要があります

## ユースケース

- **従業員**と**業務委託先**のオンボーディング
- **福利厚生**と**給与**の受給資格チェック

### 注意事項

- **`date`** は生年月日ではなく、**書類の発行日**です。
- このルートは、**クエリパラメータ**のみの **GET** として公開されています（現在のバックエンドに **POST** はありません）。
- **`PE`** は（この連携での用法として）**permiso especial de permanencia** を指し、重要な公的地位を有する者を意味する「PEP」ではありません。
- **404**（記録が見つからない、または発行日が正しくない）は課金されます。接続の失敗（CAPTCHA、タイムアウト、上流の障害）は `Unable to connect to the source. Please try again later.` とともに **409** を返し、課金されません。
- レスポンスのフィールドには**特別なカテゴリーの個人データ**が含まれることがあります。法律とポリシーで許可されている場合にのみ使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/afiliaciones
```

- クエリパラメータ: `documentType`、`documentNumber`、`date`
