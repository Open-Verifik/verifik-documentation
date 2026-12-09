# Conductores de Taxi en Bogotá por Tarjeta de Control

> Recupera información del conductor de taxi y tarjeta de operación en Bogotá usando el número de tarjeta de control.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/colombia/taxis-conductores-bogota-por-tarjeta/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/taxi-drivers/card/{controlCardNumber}`

Este servicio retorna información del conductor de taxi y detalles de tarjeta de operación en Bogotá proporcionando el número de tarjeta de control.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `controlCardNumber` | `string` | Yes | — | Número de tarjeta de control a consultar. |

### Example Path Parameters

```json
{
  "controlCardNumber": "3002873"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arl": "POSITIVA COMPAÑÍA DE SEGUROS",
    "bloodType": "O+",
    "companyName": "TAX EXPRESS S.A.",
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
  },
  "signature": {
    "dateTime": "March 25, 2026 12:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FYG0N"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No_result_found_for_the_indicated_control_card"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing controlCardNumber\n"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/taxi-drivers/card/{controlCardNumber}
```

- Path params: `controlCardNumber`
