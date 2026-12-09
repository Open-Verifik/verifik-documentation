# SISCONMP — 危険物運搬者研修記録

> 危険物運搬に関する SISCONMP 研修・受講記録を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/information-system-for-drivers-transporting-dangerous-goods/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

SISCONMP（Sistema de Control y Monitoreo de Personal）で、運送・荷役オペレーター等の研修登録を確認します。参加者の documentType と documentNumber をクエリで送り、教育機関・講座名・交付日・有効期限・免許状態などを取得できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 証明書種別。CC、CE、PA のいずれか。 |
| `documentNumber` | `string` | Yes | — | 参加者の証番号（スペース・句点なし）。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "DIVcodigHeadquarters": "11001000",
    "DIVnameHeadquarters": "BOGOTA",
    "NIDHeadquarters": "9131",
    "NIT_educationalInstitution": "901139908",
    "class": "",
    "dateExpedition": "2021/09/11",
    "dateExpeditionLicense": "2016/12/10",
    "descriptionClass": "",
    "documentNumber": "1030644022",
    "documentType": "CC",
    "expirationDate": "2023/09/11",
    "expirationDateLicense": "2026/12/10",
    "inactive": "No",
    "lastName": "URIBE SANCHEZ",
    "licenseNumber": "1030644022",
    "nameFile": "ejemplo",
    "nameHeadquarters": "INSTITUCION DE EDUCACION PARA EL TRABAJO Y EL DESARROLLO HUMANO CORPOIBEROAMERICANA S.A.S",
    "nameTraining": "CURSO BASICO",
    "names": "CHRISTIAN XAVIER",
    "numericalValueClass": "0",
    "typeTraining": "CURSO BASICO",
    "typeVehicle": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 13, 2023 4:05 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### メモ

- SISCONMP は危険物輸送に関わる要員の管理・モニタリング制度です。
- **CURSO BASICO** は基礎講座を示す例です。
- 講習証明には有効期限があり、更新が必要な場合があります。
- **`inactive: "No"`** は当該記録が有効であることを示す例です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Query params: `documentType`, `documentNumber`
