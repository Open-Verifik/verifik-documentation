# 波哥大 — 出租车驾驶员（车牌）

> 通过车辆车牌查询波哥大登记出租车驾驶员及营运卡信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/bogota-taxi-drivers-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/taxi-drivers/plate`

本接口返回波哥大出租车驾驶员与营运卡相关信息。将车辆 车牌（plate） 作为 URL 最后一段 路径 传递（例如 …/plate/WMN482），不要使用查询参数。车牌为 5–6 位字符，不含空格或英文句点。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | /plate/ 后的路径段。5–6 个字符；不含空格或圆点。 |

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "arl": "ARP SURA (ANTES SURATEP)",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3018528",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "REINEL",
          "identificationNumber": "80873223",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "AMADO CRUZ"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "16-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "24-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    },
    {
      "arl": "POSITIVA COMPAÑÍA DE SEGUROS",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3002873",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "ADINAEL",
          "identificationNumber": "1232891942",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "SANCHEZ  MELO"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "05-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "06-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    }
  ],
  "signature": {
    "dateTime": "March 25, 2026 12:09 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "WA9IB"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No_result_found_for_the_indicated_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/taxi-drivers/plate
```

- Query params: `plate`
